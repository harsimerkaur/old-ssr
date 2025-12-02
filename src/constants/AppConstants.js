export const WHATSAPP_PREFIX = 'https://api.whatsapp.com/send';
export const WHATSAPP_QUERY = '?text=';
export const WHATSAPP_URL = WHATSAPP_PREFIX + WHATSAPP_QUERY;
export const HASH_VALUE_FOR_GALLERY = '#images';
export const hasIntersectionObserver =
  typeof window === 'undefined' ? true : 'IntersectionObserver' in window;
export const routesForNavigation = [
  {
    // <DiscussionDetail />
    name: '/discussion',
    loggedinUser: '/home',
    notLoggedinUser: '/cases/general-practice',
  },
  {
    name: '/genie/generic_form',
    loggedinUser: '/genie',
    // fail-safe, although this will not haappen as generic form is premium content
    notLoggedinUser: '/',
  },
  {
    // <NewsPage />
    name: '/news/',
    loggedinUser: '/news',
    notLoggedinUser: '/news',
  },
  {
    name: '/college-friends',
    loggedinUser: '/moretab',
    notLoggedinUser: '/login',
  },
  {
    name: '/friends-found',
    loggedinUser: '/college-friends',
    // fail-safe, although this will not haappen as friend found is premium content
    notLoggedinUser: '/',
  },
];
export const SCROLL_UP_DELTA = 10;
export const SCROLL_DOWN_DELTA = 200;
export const MONTHS_IN_YEAR = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
export const MARGIN_TOP_FOR_MAIN = {
  mobile: 12,
  desktop: 10,
};
export const doctorCasesRegex = /^\/dr(\w+)\/cases/g;
/*
matches /cases/abc, /cases/abc/<page only 0>
*/
export const specialtyCasesRegex = /^\/cases\/(.+)((?![1-9][0-9]*).)$/;
export const categoryCasesRegex = /^\/category\/(\w+)/g;
export const DESCRIPTION_SLICE_CHARS = 60;
export const currentYear = new Date().getFullYear();
export const CUROFY_IMAGE = 'https://media.curofy.com/c_i_96x96.png';
export const KEY_CODES = {
  ESC: 27,
};
// A nice helper to tell us if we're on the server
export const isServer = !(
  typeof window !== 'undefined' &&
  window.document &&
  window.document.createElement
);

export const DEFAULT_DISCUSSION_LIKERS = {
  list: [],
  page: 0,
  isLoading: true,
  hasLoadedAll: false,
};

export const SUPER_SCRIPT_REGEX = /[a-zA-Z0-9]+\^(.+?)\^/g;
export const BOLD_REGEX = /(^|\s)\*.+?\*/g;

export const TRIPLE_USER_REGEX = /<<([^<>]+)\|([^<>]+)\|([^<>]+)>>/g;
export const LINK_REGEX = /https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9]\.[^\s]{2,}?/g;

export const BOTS_USERAGENTS = [/Googlebot/];

export const DISCUSSION_FEED_TYPE = {
  DISCUSSIONS: 'discussionPage',
  DISEASE_PAGE: 'diseasePage',
  DISCUSSION_DETAIL: 'discussionDetail',
  DRUG_UPDATES: 'drugUpdates',
  DISCUSSION_ADS: 'discussAd',
};

export const FEED_CARD_VIEW_TYPES = {
  DISCUSSION: 'discussion',
  DRUG_DISCUSSION: 'drug_discussion',
  DRUG_TOP_CARD: 'drug_top_card',
  TASK_CARD: 'task_card',
  SUGGESTIONS: 'suggestions',
  USER_PROFILE: 'user_profile',
  START_DISCUSSION: 'start_discussion',
  ACTIONABLE_BANNER: 'actionable_banner',
  DISCUSSION_CAROUSEL: 'discussion_carousel',
  SHORT_NEWS: 'short_news',
  NEWS: 'news',
  SEE_MORE: 'see_more',
  AD: 'ad',
  TITLE: 'title',
  USERS: 'users',
};

export const OPERATING_SYSTEM = {
  WINDOWS: 'windows',
  MAC: 'mac',
  LINUX: 'linix',
  UNIX: 'unix',
  ANDROID: 'android',
  IOS: 'ios',
  WINDOWS_PHONE: 'windows_phone',
};

export const CUROFY_POST_USERNAMES = {
  DRUG_NEWS: 'drugnews',
  EXPERT_INSIGHTS: 'einsights',
};

export const QUERY_SELECTOR_TYPE = {
  ID: 'id',
  CLASS_NAME: 'className',
  QUERY_SELECTOR: 'querySelector',
};

// Types of Ads UI.
// We are using 1st Ad to show large image card
// Second Ad for small image card.
export const AD_UI_TYPE = {
  LARGE_IMAGE: 'largeImage',
  SMALL_IMAGE: 'smallImage',
  SMALL_IMAGE_SECOND: 'smallImageSecond',
};

export const COOKIES_KEYS = {
  AD_TRACKED: 'AdTracked',
};
