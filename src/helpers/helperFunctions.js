import { makeSuperScriptJSX, makeBoldJSX } from './stringParse';
import {
  MONTHS_IN_YEAR,
  TRIPLE_USER_REGEX,
  LINK_REGEX,
  OPERATING_SYSTEM,
  QUERY_SELECTOR_TYPE,
} from '../constants/AppConstants';

export const parseText = inputText => {
  let text = inputText;
  text = text.replace(TRIPLE_USER_REGEX, '$1');
  const matchedLink = text.match(LINK_REGEX);
  if (matchedLink) {
    matchedLink.forEach(link => {
      const linkJSX = `<a href=${link} target="_blank">${link}</a>`;
      text = text.replace(link, linkJSX);
    });
  }

  text = makeSuperScriptJSX(text);
  text = makeBoldJSX(text);

  return text.trim();
};

export const isInViewport = el => {
  const rect = el.getBoundingClientRect();
  return (
    rect.right >= 0 &&
    rect.bottom >= 0 &&
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.left <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

export const getSEOUrl = title =>
  title
    .replace(/[`~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/gi, ' ')
    .trim()
    .replace(/\s/g, '-');

export const capitalizeWord = word =>
  word.charAt(0).toUpperCase() + word.slice(1);

export const tryFn = (fn, fallback = null) => {
  try {
    return fn();
  } catch (error) {
    return fallback;
  }
};

export function getDateMonthYearString(timestamp) {
  const readableFormat = new Date(timestamp * 1000);
  return `${readableFormat.getDate()} ${
    MONTHS_IN_YEAR[readableFormat.getMonth()]
  } ${readableFormat.getFullYear()}`;
}

export function moveUserProfileDown() {
  if (typeof document === 'undefined') {
    return;
  }
  const sideProfile = document.querySelector('.user-profile-div');
  const wholeHeaderWeb = document.querySelector('.header-top-web');

  if (sideProfile !== null && wholeHeaderWeb !== null) {
    const headerHeight = wholeHeaderWeb.getBoundingClientRect().height;
    sideProfile.style.transform = `translate(0, ${headerHeight}px)`;
  }
}

export function numberWithCommas(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function getTwoCharStringFromNumber(inputNumber) {
  const prefix = inputNumber < 10 ? '0' : '';
  return prefix + inputNumber.toString();
}

export function getLocalISOString(timestamp) {
  const tDate = new Date(timestamp * 1000);
  let offset = tDate.getTimezoneOffset();
  const localAheadOfGMT = offset < 0 ? '+' : '-';
  offset = Math.abs(offset);

  return `${tDate.getFullYear()}-${getTwoCharStringFromNumber(
    tDate.getMonth() + 1
  )}-${getTwoCharStringFromNumber(
    tDate.getDate()
  )}T${getTwoCharStringFromNumber(
    tDate.getHours()
  )}:${getTwoCharStringFromNumber(
    tDate.getMinutes()
  )}:${getTwoCharStringFromNumber(
    tDate.getSeconds()
  )}${localAheadOfGMT}${getTwoCharStringFromNumber(
    (offset / 60) | 0
  )}${getTwoCharStringFromNumber(offset % 60)}`;
}

export function getDiscussionFromId(
  discussionHash,
  discussionId,
  defaultData = {}
) {
  const discussionData = discussionHash[discussionId];
  if (typeof discussionData === 'undefined') {
    return defaultData;
  }
  return discussionData;
}

function getTimeString(hours, minutes) {
  const strampm = hours >= 12 ? 'pm' : 'am';
  let actualHour = hours % 12;
  if (actualHour === 0) {
    actualHour = 12;
  }
  return `${getTwoCharStringFromNumber(
    actualHour
  )}:${getTwoCharStringFromNumber(minutes)} ${strampm}`;
}

export function timeConverter(unixTimestamp) {
  const ONE_DAY = 1000 * 3600 * 24;
  const passedDate = new Date(unixTimestamp * 1000);
  const today = new Date();
  const yesterday = new Date(Date.now() - ONE_DAY);
  const year = passedDate.getFullYear();
  const month = MONTHS_IN_YEAR[passedDate.getMonth()];
  const date = passedDate.getDate();
  const hour = passedDate.getHours();
  const min = passedDate.getMinutes();
  const timeString = getTimeString(hour, min);
  if (passedDate.setHours(0, 0, 0, 0) === today.setHours(0, 0, 0, 0)) {
    return ['Today', timeString];
  }
  if (passedDate.setHours(0, 0, 0, 0) === yesterday.setHours(0, 0, 0, 0)) {
    return ['Yesterday', timeString];
  }
  return [`${date} ${month} ${year}`, timeString];
}

export function parseQueryParameter(query = '') {
  let queryArray = query.split('?');
  if (queryArray.length <= 1) {
    return {};
  }
  queryArray = queryArray[1].split('&');
  const queryParams = {};
  queryArray.forEach(combination => {
    const [key, val] = combination.split('=');
    queryParams[key] = val || true;
  });
  return queryParams;
}

export function getAPIHost() {
  const { API_HOST } = process.env;
  return API_HOST;
}

export function getProjectHostname() {
  const { PROJECT_HOSTNAME } = process.env;
  return PROJECT_HOSTNAME;
}

export function fixPage(isPageFixed, isImportant) {
  if (isPageFixed) {
    if (isImportant) {
      document.querySelector('html').style = 'overflow-y: hidden !important';
    } else {
      document.querySelector('html').style.overflowY = 'hidden';
    }
  } else if (isImportant) {
    document.querySelector('html').style = 'overflow-y: auto !important';
  } else {
    document.querySelector('html').style.overflowY = 'auto';
  }
}

export function getGreetingAsPerCurrentTime() {
  const data = [
    [22, 'Working late?'],
    [18, 'Good evening!'],
    [12, 'Good afternoon!'],
    [5, 'Good morning!'],
    [0, 'Early bird!'],
  ];
  const currentHour = new Date().getHours();
  let savedGreeting = '';
  for (let i = 0; i < data.length; i += 1) {
    const [hour, greeting] = data[i];
    if (currentHour >= hour) {
      savedGreeting = greeting;
      break;
    }
  }
  return savedGreeting;
}

export function getBugsnagEnvConfig() {
  const { BUGSNAG_ENVIRONMENT, BUGSNAG_API_KEY } = process.env;
  return { BUGSNAG_ENVIRONMENT, BUGSNAG_API_KEY };
}

/**
 * Determine the mobile operating system.
 * This function returns one of operating systems constants, or null.
 *
 * @returns {String}
 */
export function getMobileOperatingSystem() {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera;
  // Windows Phone must come first because its UA also contains "Android"
  if (/windows phone/i.test(userAgent)) {
    return OPERATING_SYSTEM.WINDOWS_PHONE;
  }

  if (/android/i.test(userAgent)) {
    return OPERATING_SYSTEM.ANDROID;
  }

  // iOS detection from: http://stackoverflow.com/a/9039885/177710
  if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
    return OPERATING_SYSTEM.IOS;
  }

  return null;
}

export function androidVersion() {
  let ua = navigator.userAgent || navigator.vendor || window.opera;
  ua = (ua || navigator.userAgent).toLowerCase();
  const match = ua.match(/android\s([0-9\.]*)/i);
  return match ? match[1] : undefined;
}

export function getGoogleClientId() {
  const { GOOGLE_CLIENT_ID } = process.env;
  return GOOGLE_CLIENT_ID;
}

export function getDocumentElement(selector, type = QUERY_SELECTOR_TYPE.ID) {
  if (typeof document === 'undefined') {
    return;
  }
  switch (type) {
    case QUERY_SELECTOR_TYPE.ID:
      return document.getElementById(selector);
    case QUERY_SELECTOR_TYPE.CLASS_NAME:
      return document.getElementsByClassName(selector);
    case QUERY_SELECTOR_TYPE.QUERY_SELECTOR:
      return document.querySelector(selector);
    default:
      return document.getElementById(selector);
  }
}

/**
 * Wait for an element before resolving a promise
 * @param {String} querySelector - Selector of element to wait for
 * @param {Integer} timeout - Milliseconds to wait before timing out, or 0 for no timeout
 */
export function waitForElement(querySelector, timeout) {
  return new Promise((resolve, reject) => {
    let timer = false;
    if (document.querySelectorAll(querySelector).length) return resolve();
    const observer = new MutationObserver(() => {
      if (document.querySelectorAll(querySelector).length) {
        observer.disconnect();
        if (timer !== false) clearTimeout(timer);
        return resolve();
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    if (timeout)
      timer = setTimeout(() => {
        observer.disconnect();
        reject();
      }, timeout);
  });
}

export function applySaltEncryption(salt, string) {
  const textToChars = text1 => text1.split('').map(c => c.charCodeAt(0));
  const byteHex = n => ('0' + Number(n).toString(16)).substr(-2);
  const applySaltToChar = code =>
    textToChars(salt).reduce((a, b) => a ^ b, code);

  return string
    .split('')
    .map(textToChars)
    .map(applySaltToChar)
    .map(byteHex)
    .join('');
}

export const isValidUrl = urlString => {
  const urlPattern = new RegExp(
    '^(https?:\\/\\/)?' + // validate protocol
    '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // validate domain name
    '((\\d{1,3}\\.){3}\\d{1,3}))' + // validate OR ip (v4) address
    '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // validate port and path
    '(\\?[;&a-z\\d%_.~+=-]*)?' + // validate query string
      '(\\#[-a-z\\d_]*)?$',
    'i'
  ); // validate fragment locator
  return !!urlPattern.test(urlString);
};
