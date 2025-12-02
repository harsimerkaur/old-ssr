import { useSelector } from 'react-redux';
import { parseQueryParameter } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';

export function handleDiscussionClick(discussionId, currentViewedNews) {
  Mixpanel.track('NewsFeedScreen', {
    action: 'suggested_case_open',
    screen: 'detailscreen',
    suggested_discuss_id: discussionId,
    discuss_id: currentViewedNews,
    type: 'case-carousel',
  });
}

export function useCalculateLoginPopupCreds() {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { location } = useSelector(store => store.router);
  if (OtpVerified) {
    return '';
  }
  const searchParams = parseQueryParameter(location.search);
  return Object.prototype.hasOwnProperty.call(searchParams, 'loginCreds')
    ? searchParams.loginCreds
    : '';
}

export function mixpanelEvent(newsId, autoload = false) {
  Mixpanel.track('WebCurofyNewsScreen', {
    action: 'shown',
    screen: 'detail_screen',
    news_id: newsId,
    autoload,
  });
}

export function getKeysForNewsFromStore(newsDetails, id = 1) {
  let status = 'not_loaded';
  let data = {};
  if (Object.prototype.hasOwnProperty.call(newsDetails, id)) {
    ({ status, data } = newsDetails[id]);
  }
  return { status, data };
}
