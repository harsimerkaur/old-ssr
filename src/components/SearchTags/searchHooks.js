import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { searchTags } from '../../actions/search';

export function useSearchTermChange(term, redDispatch, isSearchOpen, tagType) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (isSearchOpen) {
      const timeoutAPI = setTimeout(() => {
        if (term.length > 1) {
          redDispatch({ type: 'SET_ICON', payload: 'loading' });
          dispatch(searchTags(tagType, term));
        } else if (term.length === 1) {
          redDispatch({ type: 'EMPTY_STORE_WITHOUT_TERM', payload: term });
        } else {
          redDispatch({ type: 'EMPTY_STORE_WITHOUT_TERM', payload: term });
        }
      }, 500);
      return () => {
        clearTimeout(timeoutAPI);
      };
    }
  }, [term, tagType]);
}

export function useSearchSuccess(dispatch, tagToLoad) {
  const { cityResults, specialtyResults, actionType } = useSelector(
    store => store.searchReducer
  );

  useEffect(() => {
    if (
      actionType === 'TAG_SEARCH_RESULTS' &&
      cityResults.length > 0 &&
      tagToLoad === 'city'
    ) {
      dispatch({ type: 'TERM_SEARCH_SUCCESS', payload: cityResults });
    }
  }, [actionType]);

  useEffect(() => {
    if (
      actionType === 'TAG_SEARCH_RESULTS' &&
      specialtyResults.length > 0 &&
      tagToLoad === 'specialty'
    ) {
      dispatch({ type: 'TERM_SEARCH_SUCCESS', payload: specialtyResults });
    }
  }, [actionType]);
}

export function useNoSearchResult(dispatch) {
  const { actionType } = useSelector(store => store.searchReducer);

  useEffect(() => {
    if (actionType === 'TAG_SEARCH_FAILED') {
      dispatch({ type: 'SEARCH_NO_RESULT', payload: 'FIRST_EMPTY' });
    }
  }, [actionType]);
}
