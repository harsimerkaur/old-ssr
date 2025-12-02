import { WHATSAPP_URL } from '../constants/AppConstants';
import { getAPIHost } from './helperFunctions';

function getAllParametersObject(routePath) {
  return routePath
    .split('&')
    .map(param => param.split('='))
    .reduce((values, [key, ...allValues]) => {
      values[key] = decodeURIComponent(allValues.join('='));
      return values;
    }, {});
}

export function routingLinks(routeURL) {
  const apiHost = getAPIHost();
  let returnedUrl = routeURL;
  let configs = {
    external: false,
    api: false,
  };
  if (routeURL.startsWith('route://')) {
    const [, routeAuthority, routePath] = /route:\/\/(\w+)[\/|\?]?(.*)/g.exec(
      routeURL
    );
    const parsedData = getAllParametersObject(routePath);
    configs = {
      ...configs,
      parsedData,
    };

    if (routeAuthority === 'discuss' || routeAuthority === 'sponsor') {
      returnedUrl = `/discussion/${routePath}`;
    } else if (routeAuthority === 'profile') {
      returnedUrl = `/${routePath}`;
    } else if (routeAuthority === 'news_list') {
      returnedUrl = `/news`;
    } else if (routeAuthority === 'news') {
      returnedUrl = `/news/${routePath}`;
    } else if (routeAuthority === 'diseases' || routeAuthority === 'disease') {
      returnedUrl = `/disease/${routePath}`;
    } else if (routeAuthority === 'external') {
      returnedUrl = decodeURIComponent(parsedData.url);
      configs = {
        ...configs,
        external: true,
      };
    } else if (routeAuthority === 'api') {
      returnedUrl = parsedData.url;
      configs = {
        ...configs,
        api: true,
      };
    } else if (routeAuthority === 'followers') {
      returnedUrl = `/<user>/followers`;
    } else if (routeAuthority === 'posts') {
      returnedUrl = `/${parsedData.user}/cases`;
    } else if (routeAuthority === 'tab') {
      returnedUrl = `<tab=${routePath}>`;
    } else if (routeAuthority === 'genie') {
      returnedUrl = '/genie';
    } else if (routeAuthority === 'feed') {
      returnedUrl = '/home';
    } else if (routeAuthority === 'more') {
      returnedUrl = '/moretab';
    } else if (routeAuthority === 'my_profile_views') {
      returnedUrl = '/profileViews';
    } else if (routeAuthority === 'internal') {
      const url = decodeURIComponent(parsedData.url);
      const isCurofysRoute = url.startsWith(apiHost);
      returnedUrl = isCurofysRoute ? url.replace(apiHost, '') : url;
      configs = {
        ...configs,
        external: !isCurofysRoute,
      };
    } else if (routeAuthority === 'short_news') {
      returnedUrl = '/short-news';
      if (routePath.length !== 0) {
        returnedUrl += `?firstNews=${routePath}`;
      }
    } else if (routeAuthority === 'general_share') {
      const shareText = parsedData.text;
      returnedUrl = `${WHATSAPP_URL}${encodeURIComponent(shareText)}`;
      configs = {
        ...configs,
        external: true,
      };
    } else if (routeAuthority === 'tagfeed') {
      returnedUrl = '/category';
    }
  } else {
    const isCurofysRoute = routeURL.startsWith(apiHost);
    returnedUrl = isCurofysRoute ? routeURL.replace(apiHost, '') : routeURL;
    configs = {
      ...configs,
      external: !isCurofysRoute,
    };
  }
  return {
    returnedUrl,
    ...configs,
  };
}

// unused export only so that eslint doesn't shout that export default should be used in above function
export const xyzabc = () => 2;
