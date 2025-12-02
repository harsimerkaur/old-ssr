import api from './api';
import consts from '../constants/ApiConstants';

function requestGenieList() {
  return {
    type: 'REQUEST/GENIE_LIST',
  };
}

function receiveGenieList(payload) {
  return {
    type: 'RECEIVE/GENIE_LIST',
    payload,
  };
}

function errorGenieList(payload) {
  return {
    type: 'ERROR/GENIE_LIST',
    payload,
  };
}

export function getResourcesGenie() {
  return async (dispatch, getState) => {
    if (getState().genieReducer.geniesList.length === 0) {
      dispatch(requestGenieList());
    }
    const { data: json } = await api(
      'get',
      `${consts.HostUrl}${consts.GetGenieResources}`,
      getState
    );
    if (json.status === 0) {
      dispatch(errorGenieList(json.message));
      return;
    }
    const payload = json.data.resources.filter(
      eachResource => eachResource.resource_web_url !== ''
    );
    dispatch(receiveGenieList(payload));
  };
}

export function getGenieSubSections(requestData) {
  return async (dispatch, getState) => {
    dispatch({
      type: 'REQUEST/GENIE_SUB_TABS',
      payload: '',
      isLoading: true,
      isLoadingError: true,
    });
    const { data: json } = await api(
      'get',
      `${consts.HostUrl}${consts.GetGenieSubTabs}`,
      getState,
      requestData
    );
    if (json.status === 0) {
      dispatch({
        type: 'ERROR/GENIE_SUB_TABS',
        payload: json.message,
      });
      return;
    }
    const payload = json.data.resources.filter(
      eachResource => eachResource.resource_web_url !== ''
    );
    dispatch({
      type: 'RECEIVE/GENIE_SUB_TABS',
      payload,
    });
  };
}

export const xyz = () => 2;
