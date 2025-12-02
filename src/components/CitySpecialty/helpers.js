import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { parseQueryParameter } from '../../helpers/helperFunctions';
import { emptyAction } from '../../actions/doctors';

export function useDoctorsResults(redDispatch) {
  const { actionType } = useSelector(store => store.doctorsReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    if (actionType === 'FETCHED_CITY_SPECIALTY_LIST') {
      redDispatch({
        type: 'SEARCH_DOCTORS_FOUND',
      });
    }
    if (actionType === 'NO_CITY_SPECIALTY_LIST') {
      redDispatch({
        type: 'SEARCH_DOCTORS_NOT_FOUND',
      });
    }
    dispatch(emptyAction());
  }, [actionType]);
}

export function useDidUpdate(city, specialty, getDoctors) {
  const isMounted = useRef(false);
  useEffect(() => {
    if (!isMounted.current) {
      isMounted.current = true;
    } else {
      getDoctors(true);
    }
  }, [city, specialty]);
}

export function hrefBuilder(index) {
  return `?page=${index}`;
}

export function getCitySpecialtyFromRoute(routeParams, locationState = {}) {
  if (Object.keys(locationState).length > 0) {
    const { city = '', specialty = '', source = 'direct' } = locationState;
    return [city, specialty, source];
  }
  const { cityParams = '', specialtyParams = '' } = routeParams;
  return [cityParams, specialtyParams, 'direct'];
}

export function formLinkFromSpecialtyCity({ city = '', specialty = '' }) {
  if (city.length === 0) {
    return `/doctors/${specialty}`;
  }
  if (specialty.length === 0) {
    return `/doctors/${city}`;
  }
  return `/doctors/${city}/${specialty}`;
}

export function getPageFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  return Object.prototype.hasOwnProperty.call(searchParams, 'page')
    ? searchParams.page
    : 1;
}
