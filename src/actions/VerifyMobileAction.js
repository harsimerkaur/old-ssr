import { useContext } from 'react';
import { ThemeContext } from 'styled-components';
import { BOTS_USERAGENTS } from '../constants/AppConstants';

function isAndroid(userAgent) {
  return userAgent.match(/Android/i);
}

function isBlackBerry(userAgent) {
  return userAgent.match(/BlackBerry/i);
}

function isiOS(userAgent) {
  return userAgent.match(/iPhone|iPod/i);
}

function isOpera(userAgent) {
  return userAgent.match(/Opera Mini/i);
}

function isWindows(userAgent) {
  return userAgent.match(/IEMobile/i);
}

const isMobile = {
  Android() {
    return navigator.userAgent.match(/Android/i);
  },
  BlackBerry() {
    return navigator.userAgent.match(/BlackBerry/i);
  },
  iOS() {
    return navigator.userAgent.match(/iPhone|iPod/i);
  },
  Opera() {
    return navigator.userAgent.match(/Opera Mini/i);
  },
  Windows() {
    return navigator.userAgent.match(/IEMobile/i);
  },
  WebView() {
    if (typeof navigator === 'undefined') {
      return false;
    }
    const { standalone } = navigator;
    const safari = /safari/.test(navigator.userAgent);
    const ios = /iphone|ipod|ipad/.test(navigator.userAgent);
    let iosWebView = false;
    if (ios) {
      if (!standalone && !safari) {
        iosWebView = true;
      }
    }
    return (
      iosWebView ||
      navigator.userAgent.match(/WebView/i) || // For android webview
      navigator.userAgent.includes('wv')
    );
  },
  any() {
    if (typeof navigator === 'undefined') {
      return false;
    }
    const { userAgent } = navigator;
    return (
      isAndroid(userAgent) ||
      isBlackBerry(userAgent) ||
      isiOS(userAgent) ||
      isOpera(userAgent) ||
      isWindows(userAgent)
    );
  },
};

export function useIsMobile() {
  const { userAgent } = useContext(ThemeContext);
  const whichAgent =
    isAndroid(userAgent) ||
    isBlackBerry(userAgent) ||
    isiOS(userAgent) ||
    isOpera(userAgent) ||
    isWindows(userAgent);
  return Boolean(whichAgent);
}

export function useIsBot() {
  const { userAgent } = useContext(ThemeContext);
  return BOTS_USERAGENTS.some(agent => agent.test(userAgent));
}

export default isMobile;
