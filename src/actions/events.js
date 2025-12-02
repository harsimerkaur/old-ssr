import api from './api';
import consts from '../constants/ApiConstants';

const months = [];
months[0] = 'January';
months[1] = 'February';
months[2] = 'March';
months[3] = 'April';
months[4] = 'May';
months[5] = 'June';
months[6] = 'July';
months[7] = 'August';
months[8] = 'September';
months[9] = 'October';
months[10] = 'November';
months[11] = 'December';

function formatDate(startDateValue, endDateValue) {
  const startDateMonth = months[startDateValue.getMonth()];
  const endDateMonth = months[endDateValue.getMonth()];
  const startDate = startDateValue.getDate();
  const endDate = endDateValue.getDate();

  if (startDateMonth === endDateMonth) {
    if (startDate === endDate) {
      return `${startDateMonth} ${startDate}`;
    }
    return `${startDateMonth} ${startDate} - ${endDate}`;
  }
  return `${startDateMonth} ${startDate} - ${endDateMonth} ${endDate}`;
}

function doDatesWork(startDate, endDate) {
  const startDateValue = new Date(startDate);
  const endDateValue = new Date(endDate);
  const formattedDates = formatDate(startDateValue, endDateValue);
  const eventDays =
    (endDateValue.getTime() - startDateValue.getTime()) / (1000 * 3600 * 24) +
    1;

  return {
    datedString: formattedDates,
    startMonth: formattedDates.split(' ')[0],
    eventDays,
  };
}

function receiveMedicalEvent(actionType, payload, extraPayload = {}) {
  const datedEvents = payload.map(event => {
    return {
      ...event,
      ...doDatesWork(event.start_date, event.end_date),
    };
  });
  let payloadObject = {};
  datedEvents.forEach(dE => {
    payloadObject = {
      ...payloadObject,
      [dE.id]: dE,
    };
  });
  return {
    type: actionType,
    payload: { ...payloadObject, ...extraPayload },
  };
}

export function getMedicalEvents(eventId = '') {
  return async (dispatch, getState) => {
    const isSingleEvent = eventId !== '';
    const actionPrefix = isSingleEvent ? 'DETAIL' : 'LIST';
    const actionType = `RECEIVE/MEDICAL_EVENTS_${actionPrefix}`;
    if (isSingleEvent) {
      dispatch({
        type: 'REQUEST/MEDICAL_EVENTS_DETAIL',
        payload: {
          isLoadingDetail: true,
        },
      });
    } else {
      dispatch({
        type: 'REQUEST/MEDICAL_EVENTS_LIST',
        payload: {
          isLoadingList: true,
        },
      });
    }
    let requestUrl = consts.HostUrl + consts.GetEvents;
    if (isSingleEvent) {
      requestUrl = `${requestUrl}?eventId=${eventId}`;
    }
    const { data: json } = await api('get', requestUrl, getState);
    const extraPayload = isSingleEvent
      ? { isLoadingList: false }
      : { isLoadingDetail: false };
    dispatch(receiveMedicalEvent(actionType, json.results, extraPayload));
  };
}

function registeringForEvent(eventId) {
  return {
    type: 'REGISTERING/MEDICAL_EVENTS_DETAIL',
    payload: eventId,
  };
}

function registeredForEvent(eventId) {
  return {
    type: 'REGISTERED/MEDICAL_EVENTS_DETAIL',
    payload: eventId,
  };
}

export function registerForEvent(eventId) {
  return async (dispatch, getState) => {
    dispatch(registeringForEvent(eventId));
    const requestUrl = `${consts.HostUrl}${consts.RegisterEvent}?eventId=${eventId}&doRegister=true`;
    const { data: json } = await api('post', requestUrl, getState);
    if (json.message === 'Registered') {
      dispatch(registeredForEvent(eventId));
    }
  };
}
