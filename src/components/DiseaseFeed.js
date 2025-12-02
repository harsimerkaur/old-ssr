import React, { Fragment, useEffect, useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import classnames from 'classnames';
import PopulateDiscussion from './PopulateDiscussion';
import { diseaseTabs, feedTabsArray } from './DiseaseFeed/DiseaseConstants';
import FeedTabs from './DiseaseFeed/FeedTabs';
import DiseaseDoctorsList from './DiseaseFeed/DiseaseDoctorsList';
import {
  getUserDiseasePage,
  clearDiscussions,
  getDiseasePage,
  getTrendingCases,
  getTrendingDiseases,
  updateStoreForDiseasePageFeed,
  resetDiscussionActionType,
  clearDiseaseUsersStore,
} from '../actions/discussion';
import '../componentcss/diseaseFeed.css';
import LoaderPlaceholder from './LoaderPlaceholder';
import RightMostSideLoading from './RightMostSideLoading';
import { getAPIHost } from '../helpers/helperFunctions';
import Breadcrumbs from './basics/Breadcrumbs';
import { DISCUSSION_FEED_TYPE } from '../constants/AppConstants';

const TrendingCases = Loadable({
  loader: () =>
    import(/* webpackChunkName: "trendingcases" */ './TrendingCases'),
  loading: () => null,
  modules: ['./TrendingCases'],
  webpack: () => [require.resolveWeak('./TrendingCases')],
});

const TrendingDiseasesCard = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "trendingdiseasescard" */ './TrendingDiseases/TrendingDiseasesCard'
    ),
  loading: () => null,
  modules: ['./TrendingDiseases/TrendingDiseasesCard'],
  webpack: () => [
    require.resolveWeak('./TrendingDiseases/TrendingDiseasesCard'),
  ],
});

const DiseaseTag = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "trendingdiseasescard" */ './TrendingDiseases/DiseaseTag'
    ),
  loading: () => null,
  modules: ['./TrendingDiseases/DiseaseTag'],
  webpack: () => [require.resolveWeak('./TrendingDiseases/DiseaseTag')],
});

const PageNotFound = Loadable({
  loader: () => import(/* webpackChunkName: "pagenotfound" */ './PageNotFound'),
  loading: () => null,
  modules: ['./PageNotFound'],
  webpack: () => [require.resolveWeak('./PageNotFound')],
});

// if (!URLSearchParams) {
//   import('url-search-params-polyfill');
// }

const DiseaseFeed = ({ match, location, history }) => {
  const [selectedTab, setSelectedTab] = useState(
    diseaseTabs.MAIN.toLowerCase()
  );
  const selectedTabRef = useRef(diseaseTabs.MAIN.toLowerCase());
  const [loadingDiseasePage, setLoadingDiseasePage] = useState(true);
  const [diseaseNotFound, setDiseaseNotFound] = useState(false);
  const [isTrendingCasesLoading, setIsTrendingCasesLoading] = useState(true);
  const [isTrendingDiseasesLoading, setIsTrendingDiseasesLoading] = useState(
    true
  );

  const {
    diseasePageHash,
    diseasePageLoading,
    actionType,
    diseasePageTrendingCases,
    diseasePageTrendingDiseases,
    diseasePageExists,
  } = useSelector(store => store.discussionReducer);

  const [diseasePage, setDiseasePage] = useState({});
  const dispatch = useDispatch();
  const [tabsArray, setTabsArray] = useState([...feedTabsArray]);
  const { disease_param: diseaseParam } = match.params;
  const tabSelectedIsMounted = useRef(false);
  const diseaseNameIsMounted = useRef(false);
  const searchLocationIsMounted = useRef(false);
  const { search } = location;
  const isMounted = useRef(false);

  function checkIfMainTabIsSelected() {
    const searchQuery = new URLSearchParams(search);
    return (
      (!selectedTab && selectedTab === diseaseTabs.MAIN) ||
      (!selectedTabRef.current &&
        selectedTabRef.current === diseaseTabs.MAIN) ||
      !searchQuery.get('tab')
    );
  }

  const getDiseaseDetailFromDiseasPageHash = () => {
    setLoadingDiseasePage(true);
    const { disease_param: diseaseNameHashId } = match.params;
    const diseasePageData = diseasePageHash[diseaseNameHashId];
    if (
      diseasePageData &&
      diseasePageData.disease_page &&
      diseasePageData.disease_page.length
    ) {
      setDiseasePage(diseasePageData.disease_page[0]);
      setLoadingDiseasePage(false);
      // Discussions store has to be updated using diseasePageHash feed
      // when discussions store is cleared while navigation to discussion page.
      if (checkIfMainTabIsSelected()) {
        dispatch(updateStoreForDiseasePageFeed({ feed: diseasePageData.feed }));
      }
    } else if (diseasePageExists) {
      const query = new URLSearchParams(search);
      // diseasePageExists is set to false in case there is no disease exist for search query.
      dispatch(
        getDiseasePage({
          diseaseId: diseaseParam,
          updateDiscussionStore: !query.get('tab'),
        })
      );
    }
  };

  function fetchUserDiseasePage(extraParams) {
    if (
      selectedTab !== diseaseTabs.MAIN ||
      selectedTabRef.current !== diseaseTabs.MAIN
    ) {
      dispatch(
        getUserDiseasePage({
          ...extraParams,
          type:
            selectedTab !== diseaseTabs.MAIN
              ? selectedTab
              : selectedTabRef.current,
          disease_id: diseaseParam,
        })
      );
    }
  }

  function fetchTrendingCases() {
    if (
      !diseasePageTrendingCases ||
      (diseasePageTrendingCases && !diseasePageTrendingCases.length)
    ) {
      dispatch(
        getTrendingCases({
          type: 'trending',
        })
      );
    } else {
      setIsTrendingCasesLoading(false);
    }
  }

  function fetchTrendingDiseases() {
    if (
      !diseasePageTrendingDiseases ||
      (diseasePageTrendingDiseases && !diseasePageTrendingDiseases.length)
    ) {
      dispatch(getTrendingDiseases());
    } else {
      setIsTrendingDiseasesLoading(false);
    }
  }

  function fetchDiseases(extraParams) {
    const searchQuery = new URLSearchParams(search);
    selectedTabRef.current = searchQuery.get('tab');
    if (
      (searchQuery && searchQuery.get('tab') === diseaseTabs.MAIN) ||
      !searchQuery.get('tab')
    ) {
      getDiseaseDetailFromDiseasPageHash();
    } else if (!loadingDiseasePage) {
      // If disease page is already fetched.
      fetchUserDiseasePage(extraParams);
    } else {
      getDiseaseDetailFromDiseasPageHash();
      fetchUserDiseasePage(extraParams);
    }
  }

  function emptyDiscussionsInStore() {
    dispatch(clearDiscussions(undefined, false));
  }

  function refreshDiseasePage() {
    getDiseaseDetailFromDiseasPageHash();
    fetchTrendingCases();
    fetchTrendingDiseases();
  }

  function tabChanged(tab) {
    setSelectedTab(tab);
    emptyDiscussionsInStore();
    if (tab === diseaseTabs.MAIN) {
      history.push({ pathname: `/disease/${diseaseParam}` });
    } else {
      history.push({
        pathname: `/disease/${diseaseParam}`,
        search: `?tab=${tab}`,
      });
    }
  }

  const handleTabSelection = tab => {
    dispatch(resetDiscussionActionType());
    tabChanged(tab);
  };

  function NavigateToRecentTab() {
    const searchQuery = new URLSearchParams(search);
    setTabsArray(tabsArray.filter(val => val.type !== diseaseTabs.MAIN));
    if (
      !searchQuery.get('tab') ||
      searchQuery.get('tab') === diseaseTabs.MAIN
    ) {
      tabChanged(diseaseTabs.RECENT);
    }
  }

  function getNavigationLinks() {
    const navigationLinks = [
      {
        name: 'Disease',
        route: `/disease/${diseaseParam}`,
      },
      {
        name: diseasePage.title1,
        route: `/disease/${diseaseParam}`,
      },
    ];
    return navigationLinks;
  }

  // Handle Disease param change in route params
  useEffect(() => {
    if (diseaseParam && diseaseNameIsMounted.current) {
      emptyDiscussionsInStore();
      setTabsArray([...feedTabsArray]);
      setDiseaseNotFound(false);
      const searchQuery = new URLSearchParams(search);
      if (searchQuery.get('tab')) {
        setSelectedTab(searchQuery.get('tab'));
        fetchDiseases({ page: 0 });
      } else {
        setSelectedTab(diseaseTabs.MAIN);
        fetchDiseases({ page: 0 });
      }
    }
    diseaseNameIsMounted.current = true;
  }, [diseaseParam]);

  // Handling change in feed tabs.
  useEffect(() => {
    if (selectedTab === diseaseTabs.PEOPLE && tabSelectedIsMounted.current) {
      emptyDiscussionsInStore();
      dispatch(clearDiseaseUsersStore());
    }
    if (selectedTab !== diseaseTabs.PEOPLE && tabSelectedIsMounted.current) {
      emptyDiscussionsInStore();
    }
    if (selectedTab) {
      tabSelectedIsMounted.current = true;
    }
  }, [selectedTab]);

  // Handling change in search param in url location.
  useEffect(() => {
    if (searchLocationIsMounted.current && search) {
      const searchQuery = new URLSearchParams(search);
      if (searchQuery && searchQuery.get('tab')) {
        setSelectedTab(searchQuery.get('tab'));
        emptyDiscussionsInStore();
      }
    }
    searchLocationIsMounted.current = true;
  }, [search]);

  // Action Type changes
  useEffect(() => {
    if (actionType === 'DISEASE_PAGE_NO_FEED') {
      NavigateToRecentTab();
    }
    // Whenever discussions are cleared, refetch diseases.
    // discussions are cleared when new tab is selected or
    // component is unmounted.
    if (actionType === 'CLEAR_DISCUSSIONS') {
      fetchDiseases({ page: 0 });
    }
    if (actionType === 'FETCHED_TRENDING_CASES') {
      setIsTrendingCasesLoading(false);
    }
    if (actionType === 'FETCHED_TRENDING_DISEASES') {
      setIsTrendingDiseasesLoading(false);
    }
  }, [actionType]);

  // Empty feed when component unmount.
  useEffect(() => {
    return emptyDiscussionsInStore;
  }, []);

  // Waiting for DiseasePage API call to complete.
  useEffect(() => {
    if (!diseasePageLoading) {
      setLoadingDiseasePage(diseasePageLoading);
      if (actionType === 'SET_DISEASE_PAGE') {
        getDiseaseDetailFromDiseasPageHash();
      }
      if (!diseasePageExists) {
        setDiseaseNotFound(true);
      }
    }
    setLoadingDiseasePage(diseasePageLoading);
  }, [diseasePageLoading, actionType, diseasePageExists]);

  // This code is run on component mount to update disease page.
  // isMounted Ref is used as useEffect does not work with SSR.
  if (loadingDiseasePage && !isMounted.current) {
    isMounted.current = true;
    const searchQuery = new URLSearchParams(search);
    selectedTabRef.current = searchQuery.get('tab');
    if (searchQuery.get('tab')) {
      setSelectedTab(searchQuery.get('tab'));
      refreshDiseasePage();
    } else {
      setSelectedTab(diseaseTabs.MAIN);
      refreshDiseasePage();
    }
  }

  function getDiseaseJSX() {
    if (!diseaseNotFound) {
      return (
        <Fragment>
          {diseasePage.title1 && (
            <Helmet>
              <title>{`${diseasePage.title1}- Clinical cases, top doctors`}</title>
              <meta name="description" content={diseasePage.description} />
              <meta
                property="og:title"
                content={`${diseasePage.title1}- Clinical cases, top doctors`}
              />
              <meta
                property="og:description"
                content={diseasePage.description}
              />
              <meta
                property="og:url"
                content={`${getAPIHost()}/disease/${diseaseParam}`}
              />
              <link
                rel="canonical"
                href={`${getAPIHost()}/disease/${diseaseParam}`}
              />
            </Helmet>
          )}
          <div
            className={classnames({
              'disease-page-container': true,
              'col-xs-12': true,
              'col-sm-8': true,
              'col-md-8': true,
              'col-lg-8 nopadding': true,
              'discussion-cards-no-gap':
                !selectedTab || selectedTab === diseaseTabs.MAIN,
            })}
          >
            {loadingDiseasePage && <LoaderPlaceholder />}
            {!loadingDiseasePage && diseasePage.title1 && (
              <div className="disease-desc-card">
                <Breadcrumbs
                  navigationLinks={getNavigationLinks()}
                  source="Disease-page"
                />
                <h1 className="disease-title1">{diseasePage.title1}</h1>
                <p className="disease-desc">{diseasePage.description}</p>
                {diseasePage.alternate_name &&
                diseasePage.alternate_name.length ? (
                  <h2 className="disease-alternative-names-heading">
                    Disease Alternative Name
                  </h2>
                ) : null}
                {diseasePage.alternate_name &&
                diseasePage.alternate_name.length ? (
                  <div className="alternate-name-container">
                    {diseasePage.alternate_name.map(alternateName => (
                      <DiseaseTag
                        key={alternateName}
                        diseaseId={diseasePage.tag_id}
                        diseaseRoute=""
                        sourceType=""
                        diseaseName={alternateName}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            )}
            {!loadingDiseasePage && (
              <FeedTabs
                selectedTab={selectedTab}
                tabSelection={handleTabSelection}
                tabs={tabsArray}
              />
            )}
            {selectedTab !== diseaseTabs.PEOPLE ? (
              <PopulateDiscussion
                asFeed={
                  (selectedTab && selectedTab !== diseaseTabs.MAIN) ||
                  (selectedTabRef.current &&
                    selectedTabRef.current !== diseaseTabs.MAIN)
                }
                fetchDiscussions={fetchDiseases}
                diseaseName={diseaseParam}
                source="Disease-page"
                loadFeedOnMount={false}
                diseaseTitle={diseasePage.title1}
                discussionFeedType={
                  selectedTab || selectedTab === diseaseTabs.MAIN
                    ? DISCUSSION_FEED_TYPE.DISEASE_PAGE
                    : DISCUSSION_FEED_TYPE.DISCUSSIONS
                }
              />
            ) : null}
            {selectedTabRef.current === diseaseTabs.PEOPLE ||
            selectedTab === diseaseTabs.PEOPLE ? (
              <DiseaseDoctorsList
                diseaseNameHashId={diseaseParam}
                loadDoctors
              />
            ) : null}
          </div>
          <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 disease-page-right-panel">
            {isTrendingDiseasesLoading ? (
              <div className="hidden-xs">
                <RightMostSideLoading />
              </div>
            ) : (
              <TrendingDiseasesCard
                sourceType="Trending-Disease"
                trendingDiseases={diseasePageTrendingDiseases}
              />
            )}
            {isTrendingCasesLoading ? (
              <div className="hidden-xs">
                <RightMostSideLoading />
              </div>
            ) : (
              <TrendingCases
                trendingCases={diseasePageTrendingCases}
                sourceType="disease-page"
              />
            )}
          </div>
        </Fragment>
      );
    }
    return (
      <PageNotFound
        diseasePage
        message="Sorry, we couldn’t find this disease page"
        trendingDiseases={diseasePageTrendingDiseases}
      />
    );
  }

  return getDiseaseJSX();
};

export default DiseaseFeed;
