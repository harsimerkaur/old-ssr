import mixpanel from 'mixpanel-browser';
import Cookies from 'js-cookie';
import isMobile from './actions/VerifyMobileAction';

const { MIXPANEL_TOKEN } = process.env;

mixpanel.init(MIXPANEL_TOKEN, {
  debug: true,
});

export const Mixpanel = {
  identify: id => {
    mixpanel.identify(id);
  },
  alias: id => {
    mixpanel.alias(id);
  },
  track: (name, props) => {
    mixpanel.track(name, {
      ...props,
      loggedIn: Cookies.get('OtpVerified'),
      viewport: isMobile.any() ? 'mobile' : 'desktop',
    });
  },
  people: {
    set: props => {
      mixpanel.people.set(props);
    },
  },
  register: props => {
    mixpanel.register(props);
  },
  get_distinct_id: () => mixpanel.get_distinct_id(),
};

export const dummy = () => 2;
