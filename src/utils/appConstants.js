export const ROUTES_FOR_NAVIGATION = [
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

export const RENDERED_FEED_DATA = [
  'discussion',
  'news',
  'discussion_carousel',
  'short_news',
];

export const FILTER_TABS = ['Allopathy', 'Alternative Medicine'];

export const DEVICE_ID = 4;
