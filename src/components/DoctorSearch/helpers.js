import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { parseQueryParameter } from '../../helpers/helperFunctions';
import { emptyAction } from '../../actions/doctors';

export function useDoctorsResults(redDispatch) {
  const { actionType } = useSelector(store => store.doctorsReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (actionType === 'FETCHED_DOCTOR_SEARCH_LIST') {
      redDispatch({
        type: 'SEARCH_DOCTORS_FOUND',
      });
    }
    if (actionType === 'NO_DOCTOR_SEARCH_LIST') {
      redDispatch({
        type: 'SEARCH_DOCTORS_NOT_FOUND',
      });
    }
    dispatch(emptyAction());
  }, [actionType]);
}

export function hrefBuilder(searchedTerm, index) {
  return `/doctor_search?query=${searchedTerm}&page=${index}`;
}

export function getParamsFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  const pageParam = Object.prototype.hasOwnProperty.call(searchParams, 'page')
    ? searchParams.page
    : 1;
  const queryParam = Object.prototype.hasOwnProperty.call(searchParams, 'query')
    ? searchParams.query
    : '';
  return [pageParam, queryParam];
}

export function useDidUpdate(query, getDoctors) {
  const isMounted = useRef(false);
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
    } else {
      getDoctors(true);
    }
  }, [query]);
}
