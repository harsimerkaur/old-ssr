import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { searchCurofy, initialSearchResults } from '../../actions/search';
import { isInViewport } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';

export function useRecentSearches(redDispatch, isSearchOpen) {
  const { recentSearches } = useSelector(store => store.searchReducer);
  const dispatch = useDispatch();
  const recentSearchesLength = Object.keys(recentSearches).length;

  useEffect(() => {
    if (recentSearchesLength > 0) {
      redDispatch({ type: 'RECENT_SEARCH_SUCCESS', payload: recentSearches });
    }
  }, [recentSearchesLength]);

  useEffect(() => {
    if (isSearchOpen) {
      dispatch(searchCurofy({}));
    }
  }, [isSearchOpen]);
}

export function useSearchTermChange(term, redDispatch, isSearchOpen) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (isSearchOpen) {
      const timeoutAPI = setTimeout(() => {
        if (term.length > 1) {
          redDispatch({ type: 'SET_ICON', payload: 'loading' });
          dispatch(
            searchCurofy({
              query: `Doctors: ${term}`,
              page: 0,
            })
          );
          Mixpanel.track('WebSearch', {
            action: 'doctor_search',
            query_name: term,
          });
        } else if (term.length === 1) {
          redDispatch({ type: 'SET_ICON', payload: 'cross' });
        } else {
          redDispatch({ type: 'EMPTY_STORE_WITHOUT_TERM', payload: term });
          dispatch(initialSearchResults());
        }
      }, 500);
      return () => {
        clearTimeout(timeoutAPI);
      };
    }
  }, [term]);
}

export function useSearchSuccess(redDispatch) {
  const { searchResults } = useSelector(store => store.searchReducer);
  const doctorResults = searchResults.Doctors;

  useEffect(() => {
    if (doctorResults.content.length > 0) {
      redDispatch({
        type: 'TERM_SEARCH_SUCCESS',
        payload: searchResults.Doctors,
      });
    }
  }, [doctorResults.content.length]);
}

export function useNoSearchResult(redDispatch) {
  const { actionType } = useSelector(store => store.searchReducer);

  useEffect(() => {
    if (actionType === 'SEARCH_NO_RESULT') {
      redDispatch({
        type: 'SEARCH_NO_RESULT',
      });
    }
  }, [actionType]);
}

export function useScrollFetch(state, redDispatch) {
  const dispatch = useDispatch();

  function handleFetch() {
    const allResultsDisplayed = document.getElementsByClassName(
      'each-search-result'
    );
    if (allResultsDisplayed.length > 0) {
      const lastResultDisplayed =
        allResultsDisplayed[allResultsDisplayed.length - 1];
      if (isInViewport(lastResultDisplayed) && state.canScrollFetch) {
        redDispatch({ type: 'TOGGLE_API_CALL', payload: false });
        dispatch(
          searchCurofy({
            query: `Doctors: ${state.term}`,
            page: state.page,
          })
        );
        const searchComponent = document.querySelector('.search-results-panel');
        searchComponent.removeEventListener('scroll', handleFetch);
      }
    }
  }
  useEffect(() => {
    let searchComponent = null;
    if (state.isSearchOpen) {
      searchComponent = document.querySelector('.search-results-panel');
      searchComponent.addEventListener('scroll', handleFetch);
    }
  }, [state.canScrollFetch]);
}
