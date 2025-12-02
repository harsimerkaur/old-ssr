import { push } from 'connected-react-router';
import api from './api';
import consts from '../constants/ApiConstants';
import { formLinkFromSpecialtyCity } from '../components/CitySpecialty/helpers';

function makeSearchResults(searchResponse, searchResults) {
  let results = searchResults;
  searchResponse.forEach(x => {
    const exisitingStoreDataForeFilter = searchResults[x.filter_type] || {};
    const { content = [] } = exisitingStoreDataForeFilter;

    const newDataForFilter = {
      ...exisitingStoreDataForeFilter,
      ...x,
      content: [...content, ...x.content],
    };

    results = {
      ...results,
      [x.filter_type]: newDataForFilter,
    };
  });

  return results;
}

export function searchCurofy(params) {
  return async (dispatch, getState) => {
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.CurofySearch,
      getState,
      params
    );
    if (json.status === 0) {
      return;
    }
    // means recent searches
    if (typeof params.page === 'undefined') {
      const recentSearches = json.data.filter(x => x.filter_type === 'Recent');
      if (recentSearches.length === 0) {
        dispatch({
          type: 'SEARCH_NO_RESULT',
          payload: {
            recentSearches: {},
          },
        });
      } else {
        dispatch({
          type: 'RECENT_SEARCH_SUCCESS',
          payload: {
            recentSearches: recentSearches[0],
          },
        });
      }
      return;
    }
    // term searches
    const { searchResults } = getState().searchReducer;
    const oldContent = searchResults.Doctors.content;
    const newSearchResults = makeSearchResults(json.data, searchResults);
    const searchResponse = newSearchResults.Doctors;
    if (searchResponse.content.length - oldContent.length === 0) {
      dispatch({
        type: 'SEARCH_NO_RESULT',
        payload: {},
      });
    } else {
      dispatch({
        type: 'TERM_SEARCH_SUCCESS',
        payload: {
          searchResults: newSearchResults,
        },
      });
    }
  };
}

export function initialSearchResults() {
  return {
    type: 'INITIAL_SEARCH_RESULTS',
  };
}

export function initialRecentSearches() {
  return {
    type: 'INITIAL_RECENT_SEARCHES',
  };
}

export function setSearchTag(tagType, payload) {
  return (dispatch, getState) => {
    dispatch({
      type: 'SET_SEARCH_TAG',
      payload: {
        [tagType]: payload,
      },
    });
    if (payload.length > 0) {
      const { city, specialty } = getState().searchReducer;
      const cityReplacer = city || '';
      const specialtyReplacer = specialty || '';
      const citySpecialtyObject = {
        city: cityReplacer.toLowerCase().replace(/\s+/g, '-'),
        specialty: specialtyReplacer.toLowerCase().replace(/\s+/g, '-'),
      };
      dispatch(
        push({
          pathname: formLinkFromSpecialtyCity(citySpecialtyObject),
          state: {
            ...citySpecialtyObject,
            source: `search-tags-${tagType}`,
          },
        })
      );
    }
  };
}

export function searchTags(tagType, tagQuery) {
  return async (dispatch, getState) => {
    const params = {
      query: tagQuery,
      type: `["${tagType}"]`,
    };
    const { data: json } = await api(
      'get',
      consts.HostUrl + consts.SearchTags,
      getState,
      params
    );
    if (json.length === 0) {
      dispatch({
        type: 'TAG_SEARCH_FAILED',
        payload: {
          cityResults: [],
          specialtyResults: [],
        },
      });
      return;
    }
    if (tagType === 'city') {
      dispatch({
        type: 'TAG_SEARCH_RESULTS',
        payload: {
          cityResults: json,
        },
      });
    }
    if (tagType === 'specialty') {
      dispatch({
        type: 'TAG_SEARCH_RESULTS',
        payload: {
          specialtyResults: json,
        },
      });
    }
  };
}
