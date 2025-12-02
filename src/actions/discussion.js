import { push } from 'connected-react-router';
import Cookies from 'js-cookie';
import ReactGA from 'react-ga';
import api from './api';
import consts from '../constants/ApiConstants';
import { fireDatabase } from '../firebase';
import { RENDERED_FEED_DATA } from '../utils/appConstants';
import { goBackHistory } from './extras';
import { Mixpanel } from '../mixpanel';
import {
  COOKIES_KEYS,
  DEFAULT_DISCUSSION_LIKERS,
  FEED_CARD_VIEW_TYPES,
} from '../constants/AppConstants';
import { diseaseTabs } from '../components/DiseaseFeed/DiseaseConstants';

export const sponsorAdsAction = {
  VIEWED: 'viewed',
  CLICKED: 'clicked',
};

export function handleFeedScrolling() {
  return (dispatch, getState) => {
    const {
      currentPageForDiscussFeed,
      totalPagesCalled,
    } = getState().discussionReducer;
    const nextPage = currentPageForDiscussFeed === 0 ? 0 : totalPagesCalled;
    return nextPage > 0;
  };
}

export function setScrollPosition(scrollPosition) {
  return {
    type: 'SET_SCROLL_POSITION',
    payload: {
      scrollPosition,
    },
  };
}

function updateDiscussionArrayAndHash(
  discussions,
  scrollPosition,
  discussionHash,
  userHash
) {
  let position = scrollPosition;
  const newDiscussionHash = { ...discussionHash };
  const newUserHash = { ...userHash };
  let userTaskDetail = {};
  const formattedDiscussion = discussions
    .map((x, i) => {
      if (
        x.view_type === FEED_CARD_VIEW_TYPES.DISCUSSION ||
        x.view_type === FEED_CARD_VIEW_TYPES.DRUG_DISCUSSION
      ) {
        // discussions is an array for this view_type
        const allDiscussions = x.discussions;
        // if content is present in 1st discussion in the array, ignore
        if (typeof allDiscussions[0].content !== 'undefined') {
          return null;
        }
        const storedDiscussions = allDiscussions.map(disc => {
          const { discussion_id: discussionId, user } = disc;
          const reformedDiscussion = { ...disc };
          // add to discussion hash
          newDiscussionHash[discussionId] = disc;

          if (Object.keys(newUserHash).includes(user.username)) {
            reformedDiscussion[user] = newUserHash[user.username];
          } else {
            newUserHash[user.username] = user;
          }

          return reformedDiscussion;
        });
        return {
          ...x,
          discussions: storedDiscussions,
        };
      }
      if (x.view_type === 'task_card') {
        userTaskDetail = x.task_card;
      }
      if (position && i < scrollPosition) {
        position -= 1;
      }
      return x;
    })
    .filter(Boolean);

  return {
    discussions: formattedDiscussion,
    discussionHash: newDiscussionHash,
    userHash: newUserHash,
    position,
    userTaskDetail,
  };
}

const setDiscussions = discussions => (dispatch, getState) => {
  const {
    scrollPosition,
    discussionHash,
    userHash,
  } = getState().discussionReducer;
  const { position, ...otherPayload } = updateDiscussionArrayAndHash(
    discussions,
    scrollPosition,
    discussionHash,
    userHash
  );

  if (otherPayload.discussions.length === 0) {
    dispatch({
      type: 'REFRESH_FEED',
      payload: {
        emptyDiscussion: true,
        ...otherPayload,
      },
    });
  } else {
    dispatch({
      type: 'UPDATE_FEED',
      payload: {
        emptyDiscussion: false,
        ...otherPayload,
      },
    });
  }

  if (scrollPosition >= 0) {
    dispatch(setScrollPosition(position));
  }
};

const extendDiscussions = feedData => (dispatch, getState) => {
  const {
    discussions,
    scrollPosition,
    discussionHash,
    userHash,
  } = getState().discussionReducer;
  // remove usertask detail as this is second page call, task card comes in 1st page
  const {
    position,
    userTaskDetail,
    ...otherPayload
  } = updateDiscussionArrayAndHash(
    feedData,
    scrollPosition,
    discussionHash,
    userHash
  );
  dispatch({
    type: 'UPDATE_FEED',
    payload: {
      ...otherPayload,
      discussions: [...discussions, ...otherPayload.discussions],
    },
  });
};

function updateDiscussionInStore(id, discussion, getState) {
  /*
    Add the discussion's owner(user) to the store.
    Also update the discussion store with this id.
    */
  const { userHash, discussionHash } = getState().discussionReducer;
  const newUserHash = {
    ...userHash,
    [discussion.user.username]: discussion.user,
  };
  const newDiscussionHash = {
    ...discussionHash,
    [id]: discussion,
  };
  return {
    userHash: newUserHash,
    discussionHash: newDiscussionHash,
  };
}

function getDiscussionDetails(discussionId) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetDiscussion,
      getState,
      {
        id: discussionId,
        view_type: 'disc_data',
      }
    );
    if (json.status === 0) {
      dispatch({
        type: 'DISCUSSION_NOT_FOUND',
      });
      return;
    }
    const discussion = json.data;
    const fetchedData = {
      ...discussion,
      discussion_id: discussion.discussion_hash_id,
    };
    dispatch({
      type: 'FETCHED_DISCUSSION_DETAIL',
      payload: {
        ...updateDiscussionInStore(
          // fetchedData.discussion_id,
          discussionId,
          fetchedData,
          getState
        ),
      },
    });
  };
}

function updateSuggestionInStore(id, suggestion, getState) {
  /*
    Add the discussion's owner(user) to the store.
    Also update the discussion store with this id.
    */
  const { suggestionHash } = getState().discussionReducer;
  const newSuggestionHash = {
    ...suggestionHash,
    [id]: suggestion,
  };
  return {
    suggestionHash: newSuggestionHash,
  };
}

function getDiscussionSuggestions(discussionId) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetDiscussion,
      getState,
      {
        id: discussionId,
        view_type: 'disc_suggestions',
      }
    );
    if (json.status === 0) {
      dispatch({
        type: 'DISCUSSION_NOT_FOUND',
      });
      return;
    }
    const jsonDiscussion = json.data;
    dispatch({
      type: 'FETCHED_DISCUSSION_SUGGESTION',
      payload: {
        ...updateSuggestionInStore(discussionId, jsonDiscussion, getState),
      },
    });
  };
}

export function getAds() {
  return async (dispatch, getState) => {
    dispatch({
      type: 'FETCHING_DISCUSSION_ADS',
    });
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetAds,
      getState
    );
    if (json.status === 0) {
      dispatch({
        type: 'FETCHED_DISCUSSION_ADS/ERROR',
      });
      return;
    }
    const ads = json.data && json.data.ads_discussion_sponsored;
    // const { discussionHash } = getState().discussionReducer;
    // const newDiscussionHash = { ...discussionHash };
    // if (ads.length) {
    //   ads.map(ad => {
    //     newDiscussionHash[ad.discussion_id] = ad;
    //     return ad;
    //   });
    // }

    dispatch({
      type: 'FETCHED_DISCUSSION_ADS/SUCCESS',
      payload: {
        ads,
      },
    });
  };
}

export function getDiscussionData(discussionId) {
  return async dispatch => {
    const details = dispatch(getDiscussionDetails(discussionId));
    const suggestions = dispatch(getDiscussionSuggestions(discussionId));
    // const Ads = dispatch(getAds());
    await Promise.all([details, suggestions]);
  };
}

export function setDiscussionAction() {
  return {
    type: 'SET_DISCUSSION_ACTION',
    payload: {
      actionType: '',
    },
  };
}

function getConstantTopData(feed) {
  return feed.filter(
    feedData => !RENDERED_FEED_DATA.includes(feedData.view_type)
  );
}

function getActualFeedData(feed) {
  return feed.filter(feedData =>
    RENDERED_FEED_DATA.includes(feedData.view_type)
  );
}

/*
  This function is called when feed is initial and empty, like page 0 initial call.
  If we have a new case, do the following first:
    <TC and SD> + <New Case Posted> + <Rest of feed from API>
    We have to put the new posted case after TaskCard and StartDiscussions,
    but on top of other discussions and news in feed.
*/
const doEmptyFeedWork = feed => (dispatch, getState) => {
  const {
    newCasePosted = {},
    discussions: discussionsFromStore,
  } = getState().discussionReducer;
  let discussionData = [...feed];
  if (Object.keys(newCasePosted).length > 0) {
    const starterFeed = getConstantTopData(feed);
    const scrolledFeed = getActualFeedData(feed);
    // put the new posted discussion on top
    discussionData = [...starterFeed, newCasePosted, ...scrolledFeed];
  }
  /*
     discussionsFromStore = [] || some previously loaded feed
     discussionData = What should have been as from the api
    */
  const discussionIdsFromStore = discussionsFromStore.map(disc => disc.feed_id);
  const discussionIdsFromApi = discussionData.map(disc => disc.feed_id);
  // checking which discussions from API are not present in the store
  const difference = discussionIdsFromStore.filter(
    disc => !discussionIdsFromApi.includes(disc)
  );
  const oldDiscussionObjects = discussionsFromStore.filter(disc =>
    difference.includes(disc.feed_id)
  );
  /*
      old discussions in store are retained, no need to delete them
      they are appended below
    */
  discussionData = [...discussionData, ...oldDiscussionObjects];
  dispatch(setDiscussions(discussionData));
};

const doPopulatedFeedWork = feed => (dispatch, getState) => {
  const { discussions } = getState().discussionReducer;
  // discussion ids in store -> cant be empty as this is 2nd page api call
  const storeFeedIds = discussions.map(disc => disc.feed_id);
  // new discussions from API
  const apiFeedIds = feed.map(disc => disc.feed_id);
  // these are the new discussions which came to us from API, which were not present in the store
  const newDiscussionIds = apiFeedIds.filter(
    disc => !storeFeedIds.includes(disc)
  );
  // get the new discussions from api, proper instances/objects of them from the id array
  const newDiscussionObjects = feed.filter(disc =>
    newDiscussionIds.includes(disc.feed_id)
  );
  /*
    If some new discussions have come in this page, extend our store.
    Else no discussions were fetched, get newer discussions from one more API hit.
    */
  if (newDiscussionObjects.length > 0) {
    dispatch(extendDiscussions(newDiscussionObjects));
    return;
  }
  // forcing the handle scroll to call the API
  if (dispatch(handleFeedScrolling())) {
    dispatch({
      type: 'PAGE_BASED_API_CALL',
    });
  }
};

function setFilters(filters = []) {
  // return dispatch => {
  if (filters.length !== 0) {
    // only for <ReactTags /> implementation needs id to be an unique string
    const updatedFilters = filters.map(eachFilter => ({
      ...eachFilter,
      tags: eachFilter.tags.map(eachTag => ({
        ...eachTag,
        id: eachTag.filter_id.toString(),
      })),
    }));
    const flatFilters = [];
    updatedFilters.forEach(obj => {
      if (obj.tab_name === 'Specialty') {
        obj.tags.forEach(newObject => {
          flatFilters.push({
            value: newObject.filter_id,
            filter_id: newObject.filter_id,
            name: newObject.name.toString(),
            label: newObject.name.toString(),
            is_selected: newObject.is_selected,
          });
        });
      }
    });
    // dispatch({
    //   type: 'UPDATE_FILTERS',
    //   payload: {
    //     filters: updatedFilters,
    //     flatFilters,
    //   },
    // });
    return {
      type: 'UPDATE_FILTERS',
      payload: {
        filters: updatedFilters,
        flatFilters,
      },
      // }
    };
  }
  return {
    type: 'NO_FILTERS_AVAILABLE',
  };
  // else {
  //   // This action type is not used. Action must dispatch a plain object with object property type.
  //   dispatch({
  //     type: 'NO_FILTERS_AVAILABLE',
  //   });
  // }
  // };
}

export function getAndUpdateFiltersForWeb(cookies) {
  return async (dispatch, getState) => {
    if ('selectedFilter' in cookies) {
      dispatch({
        type: 'UPDATE_SELECTED_FILTER',
        payload: {
          selectedFilter: cookies.selectedFilter,
        },
      });
    }
    const apiData = await api(
      'get',
      consts.HostUrl + consts.GetFiltersForWeb,
      getState
    );
    const { data: json } = apiData || {};
    if (json) {
      dispatch(setFilters(json.filters));
    } else {
      // This action type is not used. Action must dispatch a plain object with object property type.
      dispatch({ type: 'GET_FILTERS_FOR_WEB_FAILED' });
    }
  };
}

function storeUpdateForGetDiscussions({
  feed,
  filters,
  emptyFeed,
  page,
  actionTypeForEmptyFeed = 'DISCUSSIONS_NOT_FOUND_WITH_FILTERS',
}) {
  return (dispatch, getState) => {
    const { totalPagesCalled } = getState().discussionReducer;
    if (feed.length === 0) {
      dispatch({
        type: actionTypeForEmptyFeed,
      });
      return;
    }
    dispatch(setFilters(filters));
    const nextRequestPage = page + 1;
    if (emptyFeed) {
      dispatch(doEmptyFeedWork(feed));
    } else {
      dispatch(doPopulatedFeedWork(feed));
    }
    const payloadData = {};
    if (nextRequestPage === totalPagesCalled + 1) {
      payloadData.totalPagesCalled = nextRequestPage;
    }
    dispatch({
      type: 'GET_DISCUSSIONS_WITH_FILTERS',
      payload: {
        currentPageForDiscussFeed: nextRequestPage,
        ...payloadData,
        discussionLoading: false, // To hide Discussions loader.
      },
    });
  };
}

export function updateStoreForDiseasePageFeed({ feed }) {
  return async dispatch => {
    // This Action is to set loading false in discussions.
    dispatch({
      type: 'DISCUSSION_STORE_UPDATE',
    });
    dispatch(
      storeUpdateForGetDiscussions({
        feed,
        emptyFeed: true,
        page: 0,
        actionTypeForEmptyFeed: 'DISEASE_PAGE_NO_FEED',
      })
    );
  };
}

function storeUpdateForGetDiseasePage({
  data: diseasePageData,
  status,
  diseaseId,
}) {
  return (dispatch, getState) => {
    // const { feed = [] } = diseasePageData;
    if (!status) {
      dispatch({
        type: 'DISEASE_DOES_NOT_EXIST',
        payload: {
          diseasePageExists: false,
          diseasePageLoading: false,
        },
      });
    } else {
      const { diseasePageHash } = getState().discussionReducer;
      const newDiseasePageHash = {
        ...diseasePageHash,
        [diseaseId]: diseasePageData,
      };
      dispatch({
        type: 'SET_DISEASE_PAGE', // update disease_page data in store
        payload: {
          diseasePageHash: newDiseasePageHash,
          diseasePageLoading: false,
          diseasePageExists: true,
        },
      });
    }
  };
}

export function storeUpdateForUserDiseasePage({ feed, type }) {
  return (dispatch, getState) => {
    const { diseaseUsers } = getState().discussionReducer;
    let diseaseUsersPayload = {}; // To update list of doctors for disease page.
    if (type === diseaseTabs.PEOPLE) {
      let users = [];
      if (feed && feed.length) {
        users = [...feed[0].users];
      }
      // Append new fetched users into existing diseaseUsers array.
      if (users && users.length) {
        if (diseaseUsers && diseaseUsers.length) {
          diseaseUsersPayload = {
            diseaseUsers: [...diseaseUsers, ...users],
          };
        } else {
          diseaseUsersPayload = { diseaseUsers: users };
        }
      }
    }
    // Dispatch action for userDiseasePage loading and
    // discussionLoading and users' list on diseasepage.
    dispatch({
      type: 'FETCHED_USER_DISEASE_PAGE',
      payload: {
        ...diseaseUsersPayload, // Disease page doctors tab list.
        diseasePageUsersLoading: false, // Loader for disease page doctors list.
        discussionLoading: false, // disease page discussion loader
      },
    });
  };
}

function storeUpdateForGetDrugPage({ feed, opened_from_web: openedFromWeb }) {
  return dispatch => {
    if (feed && feed.length) {
      const drugTopCardData = feed.filter(
        x => x.view_type === FEED_CARD_VIEW_TYPES.DRUG_TOP_CARD
      );
      if (drugTopCardData && drugTopCardData.length) {
        dispatch({
          type: 'FETCHED_DRUG_PAGE_DATA',
          payload: {
            drugTopCardData: drugTopCardData[0],
            drugPageDataLoading: false,
            feedOpenedFromWeb: openedFromWeb,
          },
        });
      }
    }
  };
}

function storeUpdateForExpertInsights({
  feed,
  opened_from_web: openedFromWeb,
}) {
  return dispatch => {
    if (feed && feed.length) {
      const drugTopCardData = feed.filter(
        x => x.view_type === FEED_CARD_VIEW_TYPES.DRUG_TOP_CARD
      );
      if (drugTopCardData && drugTopCardData.length) {
        dispatch({
          type: 'EXPERT_INSIGHTS/FETCHED',
          payload: {
            drugTopCardData: drugTopCardData[0],
            expertInsightsLoading: false,
            feedOpenedFromWeb: openedFromWeb,
          },
        });
      }
    }
  };
}

export function clearDiseaseUsersStore() {
  return dispatch => {
    dispatch({
      type: 'CLEAR_DISEASE_DOCTORS',
      payload: { diseaseUsers: [] },
    });
  };
}

export function clearDiseasePageStore() {
  return dispatch => {
    dispatch({
      type: 'CLEAR_DISEASE_PAGE',
      payload: { diseaseUsers: [] },
    });
  };
}

export function getDiscussionswithFilters(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetDiscussions,
      getState,
      requestData
    );
    dispatch(storeUpdateForGetDiscussions({ ...json.data, ...requestData }));
  };
}

export function getDiscussionsByUser(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetDiscussionsByUser,
      getState,
      requestData
    );
    dispatch(storeUpdateForGetDiscussions({ ...json.data, ...requestData }));
  };
}

export function getCoronaCases(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.CoronaCases,
      getState,
      requestData
    );
    dispatch(storeUpdateForGetDiscussions({ ...json.data, ...requestData }));
  };
}

export function getUserDiseasePage(requestData) {
  return async (dispatch, getState) => {
    let diseasePayload = {};
    // dispatch(clearDiscussions(undefined, false));
    if (requestData.type === diseaseTabs.PEOPLE) {
      diseasePayload = { diseasePageUsersLoading: true };
    } else {
      diseasePayload = { discussionLoading: true };
    }
    // To show loader when API call start on disease page.
    dispatch({
      type: 'FETCHING_USER_DISEASE_PAGE',
      payload: {
        ...diseasePayload,
      },
    });
    const { data: jsonData = {} } = await api(
      'get',
      consts.HostUrl + consts.userDiseasePage,
      getState,
      requestData
    );
    const { type } = requestData;
    // Dispatch Action for people tab on disease page.
    // This action type is used to fetch more records.
    if (type === diseaseTabs.PEOPLE) {
      if (jsonData.data && jsonData.data.feed && !jsonData.data.feed.length) {
        dispatch({
          type: 'DISEASE_USERS_NO_MORE_DATA',
        });
      } else {
        dispatch({
          type: 'DISEASE_USERS_DATA_EXISTS',
        });
      }
    }
    if (jsonData.data && jsonData.data.feed) {
      dispatch(
        storeUpdateForGetDiscussions({
          ...jsonData.data,
          ...requestData,
          ...{ emptyFeed: requestData.page === 0 },
        })
      );
      if (jsonData.data.feed && jsonData.data.feed.length) {
        dispatch(
          storeUpdateForUserDiseasePage({ ...jsonData.data, ...requestData })
        );
      }
    }
  };
}

export function getDiseasePage({
  diseaseId,
  updateDiscussionStore = true, // Disease page's discussion is not required when selected tab on disease page
  // is not main tab
}) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'FETCHING_DISEASE_PAGE',
      payload: {
        diseasePageLoading: true,
        diseasePageExists: true,
      },
    });
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.diseasePage,
      getState,
      { disease_id: diseaseId }
    );
    if (json) {
      dispatch(
        storeUpdateForGetDiseasePage({
          ...json,
          diseaseId,
        })
      );
    }

    if (updateDiscussionStore && json.data) {
      dispatch(
        storeUpdateForGetDiscussions({
          ...json.data,
          actionTypeForEmptyFeed: 'DISEASE_PAGE_NO_FEED',
        })
      );
    }
  };
}

export function getDrugPageData(requestData) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'FETCHING_DRUG_PAGE_DATA',
      payload: {
        drugPageDataLoading: true, // loader for drug top card
        discussionLoading: true, // loader for drug discussions
      },
    });
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.drugPageData,
      getState,
      requestData
    );
    if (json.data) {
      dispatch(
        storeUpdateForGetDrugPage({
          ...json.data,
        })
      );
      dispatch(
        storeUpdateForGetDiscussions({
          ...json.data,
          ...requestData,
        })
      );
    }
  };
}

export function getExpertInsights(requestData) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'EXPERT_INSGHTS/FETCHING',
      payload: {
        drugPageDataLoading: true, // loader for drug top card
        discussionLoading: true, // loader for drug discussions
      },
    });
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.expertInsights,
      getState,
      requestData
    );
    if (json.data) {
      dispatch(
        storeUpdateForExpertInsights({
          ...json.data,
        })
      );
      dispatch(
        storeUpdateForGetDiscussions({
          ...json.data,
          ...requestData,
        })
      );
    }
  };
}

export function getTrendingCases(requestData) {
  return async (dispatch, getState) => {
    const { data: jsonData } = await api(
      'get',
      consts.HostUrl + consts.trendingCases,
      getState,
      requestData
    );
    if (jsonData.data && jsonData.status) {
      const { discussion } = jsonData.data;
      dispatch({
        type: 'FETCHED_TRENDING_CASES',
        payload: {
          diseasePageTrendingCases: discussion,
        },
      });
    } else {
      dispatch({
        type: 'FETCHED_TRENDING_CASES',
        payload: {
          diseasePageTrendingCases: [],
        },
      });
    }
  };
}

export function getTrendingDiseases() {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.trendingDiseases,
      getState
    );
    if (json.data && json.status) {
      const { trending_disease: diseasePageTrendingDiseases } = json.data;
      dispatch({
        type: 'FETCHED_TRENDING_DISEASES',
        payload: {
          diseasePageTrendingDiseases,
        },
      });
    } else {
      dispatch({
        type: 'FETCHED_TRENDING_DISEASES',
        payload: {
          diseasePageTrendingDiseases: [],
        },
      });
    }
  };
}

export function getDiseasePageData({ diseaseId }) {
  return async dispatch => {
    const diseasePage = dispatch(getDiseasePage({ diseaseId }));
    const trendingCases = dispatch(getTrendingCases({ type: 'trending' }));
    const trendingDiseases = dispatch(getTrendingDiseases());
    await Promise.all([diseasePage, trendingCases, trendingDiseases]);
  };
}

export function getAllDiseasePageData({ page = 0, type = '', diseaseId }) {
  return async dispatch => {
    const diseasePage = dispatch(getDiseasePage({ diseaseId }));
    const trendingCases = dispatch(getTrendingCases({ type: 'trending' }));
    const trendingDiseases = dispatch(getTrendingDiseases());
    const userDiseasePage = dispatch(
      getUserDiseasePage({ page, type, disease_id: diseaseId })
    );
    await Promise.all([
      diseasePage,
      trendingCases,
      trendingDiseases,
      userDiseasePage,
    ]);
  };
}

export function hinderDiscussionUpdates(hinderUpdateDiscussionsCall) {
  return {
    type: 'HINDER_UPDATE_DISCUSSION',
    payload: {
      hinderUpdateDiscussionsCall,
    },
  };
}

function currentPageFeedUpdates(currentPageForDiscussFeed) {
  return {
    type: 'CURRENT_PAGE_FEED_UPDATE',
    payload: {
      currentPageForDiscussFeed,
    },
  };
}

export function clearDiscussions(
  category_id = '',
  shouldRefreshDiscussions = true
) {
  // when we change the filter or category, reset the page, call-determining, empty discussions for <PopulateDiscussion />
  return dispatch => {
    const extraPayload = {};
    if (shouldRefreshDiscussions) {
      dispatch(setDiscussions([]));
    } else {
      extraPayload.discussions = [];
    }
    dispatch({
      type: 'CLEAR_DISCUSSIONS',
      payload: {
        currentPageForDiscussFeed: 0,
        totalPagesCalled: 0,
        hinderUpdateDiscussionsCall: false,
        category_id,
        ...extraPayload,
      },
    });
  };
}

export function changeFilter(
  filterSelected,
  shouldRefreshDiscussions,
  filterSelectedName = '',
  categoryId
) {
  return dispatch => {
    Cookies.set('selectedFilter', filterSelected, { expires: 365 });
    Cookies.set('selectedFilterName', filterSelectedName, { expires: 365 });
    dispatch(clearDiscussions(categoryId, shouldRefreshDiscussions));
    dispatch({
      type: 'UPDATE_SELECTED_FILTER',
      payload: {
        selectedFilter: filterSelected.toString(),
        NewsList: {
          news: [],
        },
        extraFilters: [],
      },
    });
  };
}

export function getUserTaskDetail() {
  return (dispatch, getState) => {
    const { UserName } = getState().authenticationReducer;
    fireDatabase.ref(`users/${UserName}/tasks/tasks`).on('value', snapshot => {
      const taskObject = snapshot.val();
      const filteredTasks = {
        ...taskObject,
        tasks: taskObject.tasks.filter(
          task => !task.title.includes('Read Top Five Cases')
        ),
      };
      dispatch({
        type: 'USER_TASK_DETAIL_DATA',
        payload: {
          userTaskDetail: filteredTasks,
        },
      });
    });
  };
}

function moreTabClicked() {
  return {
    type: 'MORE_TAB/CLICK',
    payload: {
      isMoreTabClicked: true,
    },
  };
}

export function tabClickAction(tabName) {
  return (dispatch, getState) => {
    const lowerTabName = tabName.toLowerCase();
    const { pathname } = getState().router.location;
    if (tabName === 'moretab') {
      dispatch(moreTabClicked());
    }
    if (lowerTabName === 'discuss') {
      // if the route clicked is discuss and the current route is also '/' and '/home', then just scroll and donot reset
      if (pathname === '/' || pathname === '/home') {
        window.scrollTo(0, 0);
      } else {
        // if we are not / page and the user has clicked "Discuss" on header, then refresh feed
        dispatch(currentPageFeedUpdates(0));
      }
    }
    Mixpanel.track('WebTabs', { action: `${lowerTabName}_tab_open` });
  };
}

export function hinderDiscussionUpdatesOnRouteChange() {
  return (dispatch, getState) => {
    const { currentPageForDiscussFeed } = getState().discussionReducer;
    const { pathname } = getState().router.location;
    if (pathname === '/' && currentPageForDiscussFeed > 0) {
      dispatch(hinderDiscussionUpdates(true));
    }
  };
}

export function setDiscussionUserHash(newDiscs = []) {
  return (dispatch, getState) => {
    const { discussionHash, userHash } = getState().discussionReducer;

    const newDiscussionHash = { ...discussionHash };
    const newUserHash = { ...userHash };

    newDiscs.forEach(disc => {
      const { discussion_id: discussionId, user } = disc;
      newDiscussionHash[discussionId] = disc;
      newUserHash[user.username] = user;
    });

    dispatch({
      type: 'DISCUSSIONS/USERS/HASH',
      payload: {
        discussionHash: newDiscussionHash,
        userHash: newUserHash,
      },
    });
  };
}

function updateUserInStore(userData, getState) {
  /*
    Add the discussion's owner(user) to the store.
    Also update the discussion store with this id.
    */
  const { userDetailsHash } = getState().discussionReducer;
  const newUserHash = {
    ...userDetailsHash,
    [userData.user.alternate_username]: userData,
  };
  return {
    userDetailsHash: newUserHash,
  };
}

function getUserDetails(userWebFullUrl) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.UserWebProfile,
      getState,
      {
        alternate_username: userWebFullUrl,
        view_type: 'user_profile',
      }
    );
    if (json.status === 0) {
      dispatch({
        type: 'USER_NOT_FOUND',
      });
      return;
    }
    dispatch({
      type: 'FETCHED_USER_DETAIL',
      payload: { ...updateUserInStore(json.data, getState) },
    });
  };
}

function updateUserSuggestionInStore(suggestionData, getState) {
  /*
    Add the discussion's owner(user) to the store.
    Also update the discussion store with this id.
    */
  const { userSuggestionHash } = getState().discussionReducer;
  const {
    followers_details: followersDetails = {},
    cities_for_specialty: citiesForSpecialty = {},
    suggestions = {},
  } = suggestionData;
  const newSuggestionHash = {
    ...userSuggestionHash,
    [suggestionData.user.alternate_username]: {
      followersDetails,
      citiesForSpecialty,
      suggestions,
    },
  };
  return {
    userSuggestionHash: newSuggestionHash,
  };
}

function getUserSuggestions(userWebFullUrl) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.UserWebProfile,
      getState,
      {
        alternate_username: userWebFullUrl,
        view_type: 'suggestions',
      }
    );
    if (json.status === 1) {
      dispatch({
        type: 'FETCHED_USER_SUGGESTION',
        payload: { ...updateUserSuggestionInStore(json.data, getState) },
      });
    } else {
      dispatch({
        type: 'USER_NOT_FOUND',
      });
    }
  };
}

export function getUserProfileData(userWebFullUrl) {
  return async dispatch => {
    const details = dispatch(getUserDetails(userWebFullUrl));
    const suggestions = dispatch(getUserSuggestions(userWebFullUrl));
    await Promise.all([details, suggestions]);
  };
}

const postImageRequest = (imageData, getState) => {
  return api(
    'image',
    consts.HostUrl + consts.PostDiscussionImage,
    getState,
    imageData
  );
};

function postDiscussionInStore(params, allowRefresh, response = {}) {
  return (dispatch, getState) => {
    const { img_src: imageSources, description, tag_array: tagArray } = params;
    const nowTimeStamp = new Date().getTime() / 1000;
    const userProfile = getState().authenticationReducer.profile;
    const discussionData = getState().discussionReducer.discussions;
    const newDiscussion = {
      is_helpful: false,
      is_downvoted: false,
      answer_text: '',
      media: [],
      images: imageSources.map(x => ({ url: x })),
      description_text_length: description.length,
      user: userProfile.user,
      no_helpful: 0,
      tags: tagArray.map(x => ({
        name: x.name,
        tag_id: x.filter_id,
        type: 'specialty',
      })),
      full_description: description,
      title: '',
      no_answers: 0,
      no_images: 0,
      discussion_id: 'random123',
      video_present: false,
      shared_on: nowTimeStamp,
      updated_on: nowTimeStamp,
    };
    const newFeed = {
      view_type: 'discussion',
      discussions: [newDiscussion],
      feed_id: 'discussion_random123',
    };
    /*
        allow refresh is false when fake discussion is posted
        this is so that api call is not made and we hinder discussion
        when case is posted, allow refresh is marked, showing it in the feed
        */
    if (allowRefresh) {
      dispatch(hinderDiscussionUpdates(false));
      // changing the id of the discussion
      newDiscussion.discussion_id = response.discussion_id;
      newDiscussion.share_info = response.share_info;
      // setting the feed object
      newFeed.feed_id = `discussion_${response.discussion_id}`;
      newFeed.discussions = [newDiscussion];
      // removing the random123 from the feed;
      const newDiscussionData = discussionData.filter(
        discussion => discussion.feed_id !== 'discussion_random123'
      );
      const notDiscussion = getConstantTopData(newDiscussionData);
      const onlyDiscussion = getActualFeedData(newDiscussionData);
      const renderedFeed = [...notDiscussion, newFeed, ...onlyDiscussion];
      dispatch(setDiscussions(renderedFeed));
      const newDiscussionHash = getState().discussionReducer.discussionHash;
      if ('random123' in newDiscussionHash) {
        delete newDiscussionHash.random123;
      }
      dispatch({
        type: 'CASE_POST/NEW',
        payload: {
          newCasePosted: {},
          discussionHash: newDiscussionHash,
        },
      });
      return;
    }
    // this is to stop the discussions page from reloading after posting, so that it looks synchronous
    dispatch(hinderDiscussionUpdates(true));
    const notDiscussion = getConstantTopData(discussionData);
    const onlyDiscussion = getActualFeedData(discussionData);
    const renderedFeed = [...notDiscussion, newFeed, ...onlyDiscussion];
    dispatch({
      type: 'CASE_POST/NEW',
      payload: {
        newCasePosted: newFeed,
      },
    });
    dispatch(setDiscussions(renderedFeed));
  };
}

export const postWholeDiscussion = params => {
  return async (dispatch, getState) => {
    const postParams = {
      no_images: params.no_images,
      tag_ids: params.tag_ids,
      description: params.description,
    };
    dispatch(postDiscussionInStore(params, false));
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.PostDiscussion,
      getState,
      postParams
    );
    if (json.status === 0) {
      Mixpanel.track('NewsFeedScreenPost', {
        action: 'post_error',
        tag_count: params.tag_array.length,
        image_count: params.no_images,
      });
      return;
    }
    dispatch(postDiscussionInStore(params, true, json.data));
    Mixpanel.track('NewsFeedScreenPost', {
      action: 'post_success',
      tag_count: params.tag_array.length,
      image_count: params.no_images,
    });
    if (params.images.length === 0) {
      return;
    }
    const noImageDiscussion = {
      ...getState().discussionReducer.discussionHash[json.data.discussion_id],
      shouldWaitForImage: true,
    };
    dispatch({
      type: 'NEW_DISCUSSION_IMAGE_WAIT_STARTS',
      payload: {
        ...updateDiscussionInStore(
          json.data.discussion_id,
          noImageDiscussion,
          getState
        ),
      },
    });
    // promises in images so that they run simultaneously
    const allImagePromises = params.images.map((imgData, index) => {
      const imageObject = {
        id: json.data.discussion_id,
        image: imgData,
        index,
        hd: 1,
      };
      return postImageRequest(imageObject, getState);
    });
    await Promise.all(allImagePromises);
    const postedImageDiscussion = {
      ...noImageDiscussion,
      shouldWaitForImage: false,
    };
    dispatch({
      type: 'NEW_DISCUSSION_IMAGE_WAIT_DONE',
      payload: {
        ...updateDiscussionInStore(
          json.data.discussion_id,
          postedImageDiscussion,
          getState
        ),
      },
    });
  };
};

// this is called everytime we scroll, even on the first paint of the component
export function discussionFetchLogic(filterPage, fetchDiscussions) {
  return (dispatch, getState) => {
    const {
      currentPageForDiscussFeed,
      totalPagesCalled,
      hinderUpdateDiscussionsCall,
    } = getState().discussionReducer;
    ReactGA.ga(
      'send',
      'pageview',
      `'newsfeed/${currentPageForDiscussFeed - 1}`
    );
    /*
          Block refreshing the page after posting case,
          calls getDiscussion and hence the new discussion is not seen.
          This issue happens in mobile only as the URL changes, so DiscussionStore doesn't have older discussions.
        */
    let nextPage = totalPagesCalled;
    if (currentPageForDiscussFeed === 0) {
      nextPage = 0;
    }

    if (hinderUpdateDiscussionsCall) {
      dispatch(hinderDiscussionUpdates(false));
    } else {
      const pageForAPI = filterPage === '' ? nextPage : filterPage;
      dispatch({ type: 'TRIGGER_FETCH_DISCUSSIONS' }); // This action type is not used. Action must dispatch a plain object with object property type.
      fetchDiscussions({
        page: pageForAPI,
        emptyFeed: pageForAPI === 0,
      });
    }
  };
}

export function updateDiscussionGeneric(id, discussion) {
  return (dispatch, getState) => {
    const { discussionHash } = getState().discussionReducer;
    const newDiscussionHash = {
      ...discussionHash,
      [id]: discussion,
    };
    dispatch({
      type: 'UPDATE_DISCUSSION_GENERIC',
      payload: {
        discussionHash: newDiscussionHash,
      },
    });
  };
}

export function updateUserGeneric(username, userData) {
  return (dispatch, getState) => {
    const { userHash } = getState().discussionReducer;
    const newUserHash = {
      ...userHash,
      [username]: userData,
    };
    dispatch({
      type: 'UPDATE_USER_GENERIC',
      payload: {
        userHash: newUserHash,
      },
    });
  };
}

export function voteForPollAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.VoteForPoll,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { discussionId, option_id: optionId } = requestData;
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[discussionId];
    const polledDiscussion = {
      ...discussion,
      poll_options: discussion.poll_options.map(poll => ({
        ...poll,
        no_votes:
          parseInt(optionId, 10) === poll.option_id
            ? poll.no_votes + 1
            : poll.no_votes,
        voted: parseInt(optionId, 10) === poll.option_id,
      })),
      poll_answered: true,
    };
    dispatch(updateDiscussionGeneric(discussionId, polledDiscussion));
  };
}

export function toggleDiscussionHelpful(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.DiscussionHelpful,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { no_helpful: countHelpful, helpful: isHelpful } = json;
    const { discussionHash } = getState().discussionReducer;
    const updatedDiscussion = {
      ...discussionHash[requestData.id],
      is_helpful: JSON.parse(isHelpful),
      no_helpful: countHelpful,
    };
    dispatch(updateDiscussionGeneric(requestData.id, updatedDiscussion));
  };
}

/**
 *
 * @param sponsorAdId: string
 * @param type: string {viewed, clicked}
 */
export function addSponsorAddUser(sponsorAdId, type) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.sponsorAdsUser,
      getState,
      {
        sponsor_id: sponsorAdId,
        type,
      }
    );

    const {
      viewedSponsorAdsIds,
      clickedSponsorAdsIds,
    } = getState().discussionReducer;
    let payload;
    if (type === sponsorAdsAction.VIEWED) {
      payload = {
        viewedSponsorAdsIds: [...viewedSponsorAdsIds, sponsorAdId],
      };
    } else {
      payload = {
        clickedSponsorAdsIds: [...clickedSponsorAdsIds, sponsorAdId],
      };
    }
    if (json.status) {
      dispatch({
        type: 'SPONSOR_ADS_TRACKED',
        payload,
      });
    }
  };
}

export function sponsoredClickAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.SponsoredClick,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[requestData.discussion_id];
    if (discussion && Object.keys(discussion).length) {
      const updatedButtons = discussion.buttons.map(b => {
        if (b.button_id === requestData.button_id) {
          return {
            ...b,
            state: 'selected',
          };
        }
        return b;
      });
      const updatedDiscussion = {
        ...discussion,
        buttons: updatedButtons,
      };
      dispatch(
        updateDiscussionGeneric(requestData.discussion_id, updatedDiscussion)
      );
    }
    Mixpanel.track('Sponsor_Clicks_CD_v1', {
      action: `click`,
      discussion_id: requestData.discussion_id,
    });
  };
}

export function addAnswerAction(requestData) {
  return async (dispatch, getState) => {
    const answer = {
      is_edited: false,
      is_helpful: false,
      no_replies: 0,
      no_downvote: 0,
      is_highlighted: false,
      is_downvoted: false,
      no_upvote: 0,
      replies: [],
      no_helpful: 0,
      is_accepted: false,
      text: requestData.answer,
      user: getState().authenticationReducer.profile.user,
      answer_id: 'random123',
    };
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[requestData.id];

    let discussionAnswers = [answer];
    if (discussion.answers && discussion.answers.length) {
      discussionAnswers = [answer, ...discussion.answers];
    }
    const newDiscussion = {
      ...discussion,
      no_answers: discussion.no_answers + 1,
      answers: discussionAnswers,
    };
    dispatch(updateDiscussionGeneric(requestData.id, newDiscussion));
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.AddAnswer,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const newAnswer = {
      ...answer,
      answer_id: json.data,
    };

    let newDiscussionAnswers = [newAnswer];
    const newDiscussionExistingAnswers = newDiscussion.answers.slice(1);
    if (newDiscussionExistingAnswers && newDiscussionExistingAnswers.length) {
      newDiscussionAnswers = [newAnswer, ...newDiscussionExistingAnswers];
    }

    const newDiscussionAnswered = {
      ...newDiscussion,
      answers: newDiscussionAnswers,
    };
    dispatch(updateDiscussionGeneric(requestData.id, newDiscussionAnswered));
  };
}

export function answerUpvoteAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.AnswerUpvote,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[requestData.discussion_id];
    const newAnswers = discussion.answers.map(ans => {
      if (ans.answer_id === requestData.id) {
        return {
          ...ans,
          no_downvote: json.data.no_downvote,
          no_helpful: json.data.no_helpful,
          no_upvote: json.data.no_upvote,
          is_helpful: json.data.helpful && json.data.type,
          is_downvoted: json.data.helpful && !json.data.type,
        };
      }
      return ans;
    });
    const newDiscussion = {
      ...discussion,
      answers: newAnswers,
    };
    dispatch(updateDiscussionGeneric(requestData.discussion_id, newDiscussion));
  };
}

export function addReplyAction(requestData) {
  return async (dispatch, getState) => {
    const reply = {
      is_edited: false,
      is_helpful: false,
      text: requestData.reply,
      reply_id: 'random123',
      user: getState().authenticationReducer.profile.user,
      no_helpful: 0,
    };
    const { id: answerId } = requestData;
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[requestData.discussion_id];
    const answersWithReply = discussion.answers.map(ans => {
      if (ans.answer_id === answerId) {
        return {
          ...ans,
          no_replies: ans.no_replies + 1,
          replies: [reply, ...ans.replies],
        };
      }
      return ans;
    });
    const newDiscussion = {
      ...discussion,
      answers: answersWithReply,
    };
    dispatch(updateDiscussionGeneric(requestData.discussion_id, newDiscussion));
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.AddReply,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const newReply = {
      ...reply,
      reply_id: json.data,
    };
    const newAnswersWithReply = newDiscussion.answers.map(ans => {
      if (ans.answer_id === answerId) {
        return {
          ...ans,
          replies: [newReply, ...ans.replies.slice(1)],
        };
      }
      return ans;
    });
    const newDiscussionReplied = {
      ...newDiscussion,
      answers: newAnswersWithReply,
    };
    dispatch(
      updateDiscussionGeneric(requestData.discussion_id, newDiscussionReplied)
    );
  };
}

export function replyHelpfulAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.ReplyHelpful,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[requestData.discussion_id];
    const answersWithReply = discussion.answers.map(ans => {
      if (ans.answer_id === requestData.answer_id) {
        const newReplies = ans.replies.map(r => {
          if (r.reply_id === requestData.id) {
            return {
              ...r,
              is_helpful: JSON.parse(json.helpful),
              no_helpful: json.no_helpful,
            };
          }
          return r;
        });
        return {
          ...ans,
          replies: newReplies,
        };
      }
      return ans;
    });
    const newDiscussion = {
      ...discussion,
      answers: answersWithReply,
    };
    dispatch(updateDiscussionGeneric(requestData.discussion_id, newDiscussion));
  };
}

export function loadMoreAnswersDetails(requestData) {
  return async (dispatch, getState) => {
    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[requestData.id];
    dispatch(
      updateDiscussionGeneric(requestData.id, {
        ...discussion,
        areAnswersFetching: true,
      })
    );
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.LoadMoreAnswersDiscussion,
      getState,
      requestData
    );
    if (json.status === 0) {
      dispatch(
        updateDiscussionGeneric(requestData.id, {
          ...discussion,
          areAnswersFetching: false,
        })
      );
      return;
    }
    const newDiscussion = { ...discussion };
    const { answers: newAnswers } = json.data;
    if (newAnswers.length === 0) {
      // loaded all answers
      newDiscussion.hasLoadedAllAnswers = true;
      newDiscussion.areAnswersFetching = false;
    } else {
      const { answers = [] } = discussion;
      const oldAnswerIds = answers.map(a => a.answer_id);
      const newAnswerIds = newAnswers.map(a => a.answer_id);
      // all those answers from api which were not there in the old answers
      const answerIdsFromApi = newAnswerIds.filter(
        id => oldAnswerIds.includes(id) === false
      );
      const answersFromApi = newAnswers.filter(a =>
        answerIdsFromApi.includes(a.answer_id)
      );
      newDiscussion.answers = [...answers, ...answersFromApi];
      newDiscussion.hasLoadedAllAnswers = false;
      newDiscussion.areAnswersFetching = false;
    }
    dispatch(updateDiscussionGeneric(requestData.id, newDiscussion));
  };
}

export function followUserAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.FollowUser,
      getState,
      requestData
    );
    const { userHash } = getState().discussionReducer;
    const { uname: followedUsername } = requestData;
    if (userHash && !Object.keys(userHash).includes(followedUsername)) {
      return;
    }
    const followedUserData = userHash[followedUsername];
    const newUserHash = {
      ...followedUserData,
      is_following: true,
      no_followers: followedUserData.no_followers + 1,
    };
    if (json.status === 0) {
      const { message } = json;
      if (
        message === `You are already following ${followedUserData.display_name}`
      ) {
        dispatch(updateUserGeneric(followedUsername, newUserHash));
      }
      return;
    }
    dispatch(updateUserGeneric(followedUsername, newUserHash));
  };
}

export function unFollowUserAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.UnFollowUser,
      getState,
      requestData
    );
    const { userHash } = getState().discussionReducer;
    const { username2: unFollowedUsername } = requestData;
    if (userHash && !Object.keys(userHash).includes(unFollowedUsername)) {
      return;
    }
    const unFollowedUserData = userHash[unFollowedUsername];
    const newUserHash = {
      ...unFollowedUserData,
      is_following: false,
      no_followers: unFollowedUserData.no_followers - 1,
    };
    if (json.status === 0) {
      return;
    }
    dispatch(updateUserGeneric(unFollowedUsername, newUserHash));
  };
}

export function deleteDiscussionAction(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.DeleteDiscussion,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { discussions: allDiscussions } = getState().discussionReducer;
    allDiscussions.splice(
      allDiscussions.findIndex(
        x => x.feed_id === `discussion_${requestData.id}`
      ),
      1
    );
    dispatch(setDiscussions(allDiscussions));
    const {
      discussionHash: deletedDiscussionHash,
    } = getState().discussionReducer;
    delete deletedDiscussionHash[requestData.id];
    dispatch({
      type: 'DELETE_DISCUSSION',
      payload: {
        discussionHash: deletedDiscussionHash,
      },
    });
    const { location } = getState().router;
    if (location.pathname.startsWith(`/discussion/${requestData.id}`)) {
      dispatch(goBackHistory('/home', true));
    }
  };
}

export function likeShortNews(requestData) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.LikeNews,
      getState,
      requestData
    );
    if (json.status === 0) {
      return;
    }
    const { discussions } = getState().discussionReducer;
    const likedShortNews = discussions.map(f => {
      if (f.feed_id !== `short_news_${requestData.id}`) {
        return f;
      }
      const shortNewsArray = f.short_news.map(shortNews => {
        if (shortNews.short_news_id === requestData.id) {
          return {
            ...shortNews,
            is_helpful: requestData.helpful,
            no_helpful: requestData.helpful
              ? shortNews.no_helpful + 1
              : shortNews.no_helpful - 1,
          };
        }
      });
      return {
        ...f,
        short_news: shortNewsArray,
      };
    });
    dispatch({
      type: 'LIKED_SHORT_NEWS',
      payload: {
        discussions: likedShortNews,
      },
    });
  };
}

export function saveDiscussionDataAndGo(postDiscussionData) {
  return dispatch => {
    dispatch({
      type: 'SAVE_DISCUSSION_POSTING_DATA',
      payload: {
        postDiscussionData,
      },
    });
    dispatch(push('/selectFilterScreen'));
  };
}

export function getDiscussionLikesList(discussionId, isFirstCall) {
  return async (dispatch, getState) => {
    const { discussionHash: oldDiscussionHash } = getState().discussionReducer;
    let requestPage = 0;

    if (isFirstCall) {
      const discussion = oldDiscussionHash[discussionId];
      const likedDiscussionLoading = {
        ...discussion,
        likedUsers: DEFAULT_DISCUSSION_LIKERS,
      };
      dispatch(updateDiscussionGeneric(discussionId, likedDiscussionLoading));
      requestPage = 0;
    } else {
      const discussion = oldDiscussionHash[discussionId];
      const likedDiscussionLoading = {
        ...discussion,
        likedUsers: {
          ...discussion.likedUsers,
          isLoading: true,
          hasLoadedAll: false,
        },
      };
      dispatch(updateDiscussionGeneric(discussionId, likedDiscussionLoading));
      requestPage = discussion.likedUsers.page;
    }

    const requestData = {
      page: requestPage,
      discussion_id: discussionId,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.GetDiscussionLikesList,
      getState,
      requestData
    );

    const { discussionHash } = getState().discussionReducer;
    const discussion = discussionHash[discussionId];
    if (json.status === 0 || json.data.length === 0) {
      const likedDiscussion = {
        ...discussion,
        likedUsers: {
          ...discussion.likedUsers,
          isLoading: false,
          hasLoadedAll: true,
        },
      };
      dispatch(updateDiscussionGeneric(discussionId, likedDiscussion));
      return;
    }
    const likedDiscussion = {
      ...discussion,
      likedUsers: {
        list: [...discussion.likedUsers.list, ...json.data],
        page: discussion.likedUsers.page + 1,
        isLoading: false,
        hasLoadedAll: false,
      },
    };
    dispatch(updateDiscussionGeneric(discussionId, likedDiscussion));
  };
}

export function updateDiscussionViewedFromFeed(postParams) {
  return async (dispatch, getState) => {
    const { discussion_id: discussionId } = postParams;
    const { discussionHash } = getState().discussionReducer;
    const { data: json } = await api(
      'post',
      consts.HostUrl + consts.ViewedDiscussionFromFeed,
      getState,
      postParams
    );
    if (json.status) {
      // const discussion = discussionHash[discussionId];
      // const newDiscussion = {
      //   ...discussion,
      //   no_views: discussion.no_views + 1,
      // };
      // dispatch(updateDiscussionGeneric(discussionId, newDiscussion));
      Mixpanel.track('Sponsor_Views_CD_v1', {
        action: `view`,
        discussion_id: postParams.discussion_id,
      });
      Cookies.set(`${COOKIES_KEYS.AD_TRACKED}_${discussionId}`, discussionId, {
        expires: 1 / 1440,
      });
    }
  };
}

export function resetDiscussionActionType() {
  return {
    type: 'RESET_ACTION_TYPE',
  };
}
