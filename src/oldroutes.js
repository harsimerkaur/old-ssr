/* eslint-disable prettier/prettier */
/* eslint-disable no-unused-vars */
function errorLoading(error) {
  throw new Error(`Dynamic page loading failed: ${error}`);
}

const loadRoute = cb => module => cb(null, module.default);

const routes = [
  {
    path: '/postscreen',
    getComponent(location, cb) {
      import(
        './components/PostCaseScreen1Component' /* webpackChunkName: "postcase" */
      )
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },
  // Filter Screen Route
  {
    path: '/selectFilterScreen',
    getComponent(location, cb) {
      import(
        './components/PostFilterScreen' /* webpackChunkName: "postfilter" */
      )
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },
  // SignUp Routes
  {
    getComponent(location, cb) {
      import('./components/SignUpNew' /* webpackChunkName: "signupnew" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
    childRoutes: [
      {
        path: '/login',
        getComponent(location, cb) {
          import('./components/LoginNewFb' /* webpackChunkName: "loginnew" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/login/otp',
        getComponent(location, cb) {
          import('./components/OTPNew' /* webpackChunkName: "otpnew" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/signup',
        getComponent(location, cb) {
          import(
            './components/SignUpSpecialty' /* webpackChunkName: "signupspec" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/signup/details',
        getComponent(location, cb) {
          import(
            './components/SignUpDetails' /* webpackChunkName: "signupdet" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
    ],
  },

  {
    path: '/notification',
    getComponent(location, cb) {
      import('./components/Notification' /* webpackChunkName: "notification" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },

  {
    path: '/rg-cross-feed',
    getComponent(location, cb) {
      import('./components/RGCross' /* webpackChunkName: "rgcross" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },
  // curofy journey
  {
    path: '/curofy/journey/:year',
    getComponent(location, cb) {
      import(
        './components/CurofyJourney' /* webpackChunkName: "curofyjourney" */
      )
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },
  // Quiz Routes
  {
    getComponent(location, cb) {
      import('./components/QuizPage' /* webpackChunkName: "quizpage" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
    childRoutes: [
      {
        path: '/quiz',
        getComponent(location, cb) {
          import(
            './components/QuizChallenge' /* webpackChunkName: "quizchallenge" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/quiz/:quiz_id',
        getComponent(location, cb) {
          import(
            './components/QuizChallengeStart' /* webpackChunkName: "quizstart" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/questions',
        getComponent(location, cb) {
          import(
            './components/QuizQuestions' /* webpackChunkName: "quizquest" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/quizResult',
        getComponent(location, cb) {
          import('./components/QuizResult' /* webpackChunkName: "quizresult" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/quizShare',
        getComponent(location, cb) {
          import('./components/QuizShare' /* webpackChunkName: "quizshare" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/quizLeaderboard',
        getComponent(location, cb) {
          import(
            './components/QuizLeaderboard' /* webpackChunkName: "quizleader" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
    ],
  },

  // Discussion Routes // Login user...
  {
    path: '/',
    getComponent(location, cb) {
      import('./components/RootComponent' /* webpackChunkName: "root" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },
  {
    getComponent(location, cb) {
      import('./components/RootComponent' /* webpackChunkName: "root" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
    childRoutes: [
      // Events Routes
      {
        path: '/medical-events',
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import('./components/EventsList' /* webpackChunkName: "eventlist" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/medical-events/:eventId',
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/EventsDetails' /* webpackChunkName: "eventdetail" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/category/:category',
        getComponent(location, cb) {
          import(
            './components/CategoryDiscussions' /* webpackChunkName: "categorydiscussions" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // cases/id...without login
      {
        path: '/cases/:specialty',
        getComponent(location, cb) {
          import(
            './components/FakeDiscussion' /* webpackChunkName: "fakedisc" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/cases/:specialty/:page',
        getComponent(location, cb) {
          import(
            './components/FakeDiscussion' /* webpackChunkName: "fakedisc" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/bookmarks/cases',
        isPremiumContent: true,
        getComponent(location, cb) {
          import(
            './components/Bookmarked/SavedCases' /* webpackChunkName: "bookmarkedcases" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/bookmarks/news',
        isPremiumContent: true,
        getComponent(location, cb) {
          import(
            './components/Bookmarked/SavedNews' /* webpackChunkName: "bookmarkednews" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/:alternateUsername/cases',
        getComponent(location, cb) {
          import(
            './components/UserDiscussions' /* webpackChunkName: "userdisc" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // College friend search
      {
        path: '/college-friends',
        getComponent(location, cb) {
          import(
            './components/SearchCollegeFriend' /* webpackChunkName: "searchcollege" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        // needs login but handled in cdm()
        path: '/friends-found',
        isPremiumContent: true,
        getComponent(location, cb) {
          import(
            './components/CollegeFriendFound' /* webpackChunkName: "foundcollege" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // Discussion Component
      {
        path: '/discussion/:discParam',
        renderFooter: true,
        getComponent(location, cb) {
          import(
            './components/DiscussDetails' /* webpackChunkName: "discdetail" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // news list
      {
        path: '/news',
        shouldNotRenderNotif: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/ShortNewsCarousel' /* webpackChunkName: "shortnewscarousel" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // news detail
      {
        path: '/news/:newsId',
        getComponent(location, cb) {
          import('./components/NewsPage' /* webpackChunkName: "newspage" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/genie',
        isPremiumContent: true,
        getComponent(location, cb) {
          import('./components/GenieTab' /* webpackChunkName: "genietab" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/genie/generic_form',
        isPremiumContent: true,
        shouldNotRenderNotif: true,
        getComponent(location, cb) {
          import(
            './components/GenericForm' /* webpackChunkName: "genericform" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/genie/coupon/:couponId',
        isPremiumContent: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import('./components/Conference' /* webpackChunkName: "conference" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/genie/coupon/:couponId/image',
        isPremiumContent: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import('./components/CouponCode' /* webpackChunkName: "couponCode" */)
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/genie/conference/:couponId',
        isPremiumContent: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/MultipassConference' /* webpackChunkName: "multipassconference" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/genie/conference/:couponId/image',
        isPremiumContent: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/MultipassConference/ConferencePass' /* webpackChunkName: "multipassconferencepass" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // Login Tasks
      {
        path: '/phonebook-friends',
        isPremiumContent: true,
        shouldNotRenderNotif: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/LoginTasks/PhoneBookFriendsList/index' /* webpackChunkName: "phonebooklist" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/notification-task',
        isPremiumContent: true,
        shouldNotRenderNotif: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/LoginTasks/NotificationTask' /* webpackChunkName: "notificationtask" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/profilepic-task',
        isPremiumContent: true,
        shouldNotRenderNotif: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/LoginTasks/ProfilePicTask' /* webpackChunkName: "profilepictask" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/short-news',
        shouldNotRenderNotif: true,
        renderHeaderMobile: false,
        getComponent(location, cb) {
          import(
            './components/ShortNewsCarousel' /* webpackChunkName: "shortnewscarousel" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/doctors/:cityParams(/:specialtyParams)',
        renderFooter: true,
        getComponent(location, cb) {
          import(
            './components/CitySpecialty' /* webpackChunkName: "cityspecialty" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/doctor_search',
        renderFooter: true,
        getComponent(location, cb) {
          import(
            './components/DoctorSearch' /* webpackChunkName: "doctorsearch" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // Profile View Route
      {
        path: '/profileviews',
        isPremiumContent: true,
        renderSideProfile: false,
        getComponent(location, cb) {
          import(
            './components/ProfileViews' /* webpackChunkName: "profviews" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/profileviews/:alternate_name',
        isPremiumContent: true,
        renderSideProfile: false,
        getComponent(location, cb) {
          import(
            './components/ProfileViews' /* webpackChunkName: "profviews" */
          )
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      // curofy.com/drcurofyhelp - Profile Page Route
      {
        path: '/:alternate_username',
        renderFooter: true,
        getComponent(location, cb) {
          if (location.params.alternate_username.startsWith('dr')) {
            import(
              './components/UserProfileCard' /* webpackChunkName: "userprofcard" */
            )
              .then(loadRoute(cb))
              .catch(errorLoading);
          } else {
            import('./components/PageNotFound' /* webpackChunkName: "pnf" */)
              .then(loadRoute(cb))
              .catch(errorLoading);
          }
        },
      },
      {
        path: '/:alternate_username/followers',
        isPremiumContent: true,
        getComponent(location, cb) {
          import('./components/UserConnections/FollowerList')
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
      {
        path: '/:alternate_username/following',
        isPremiumContent: true,
        getComponent(location, cb) {
          import('./components/UserConnections/FollowingList')
            .then(loadRoute(cb))
            .catch(errorLoading);
        },
      },
    ],
  },
  // Page Not Found
  {
    path: '/*',
    getComponent(location, cb) {
      import('./components/PageNotFound' /* webpackChunkName: "pnf" */)
        .then(loadRoute(cb))
        .catch(errorLoading);
    },
  },
];

export default routes;
