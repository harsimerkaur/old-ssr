import api from './api';
import consts from '../constants/ApiConstants';

export function emptyAction() {
  return {
    type: 'EMPTY_DOCTORS_ACTION',
  };
}

export function emptyDoctorsList() {
  return {
    type: 'EMPTY_DOCTORS_DATA',
  };
}

export function getDoctorsCitySpecialty(city, specialty = '', page) {
  return async (dispatch, getState) => {
    const params = {
      city,
      specialty,
      page,
    };
    const apiURL = consts.HostUrl + consts.GetDoctorsCitySpecialty;
    const { data: json } = await api('get', apiURL, getState, params);
    if (json.status === 0) {
      dispatch({
        type: 'NO_CITY_SPECIALTY_LIST',
      });
      return;
    }
    dispatch({
      type: 'FETCHED_CITY_SPECIALTY_LIST',
      payload: json.data,
    });
  };
}

export function getDoctorsForSearch(query, page) {
  return async (dispatch, getState) => {
    const params = {
      query: query.toLowerCase(),
      page: page - 1,
    };
    const apiURL = consts.HostUrl + consts.DoctorsForSearch;
    const { data: json } = await api('get', apiURL, getState, params);
    if (json.status === 0) {
      dispatch({
        type: 'NO_DOCTOR_SEARCH_LIST',
      });
      return;
    }
    dispatch({
      type: 'FETCHED_DOCTOR_SEARCH_LIST',
      payload: json.data,
    });
  };
}
