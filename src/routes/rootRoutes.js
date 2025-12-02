import {
  ProfileViews,
  EventsDetails,
  EventsList,
  DiscussDetails,
  CitySpecialty,
  DoctorSearch,
  GenieTab,
  GenieSubTabs,
  ShortNewsCarousel,
  NewsPage,
  FakeDiscussion,
  CollegeFriendFound,
  SearchCollegeFriend,
  SavedCases,
  SavedNews,
  PhoneBookFriendsList,
  NotificationTask,
  ProfilePicTask,
  UserProfileCard,
  CategoryDiscussions,
  UserDiscussions,
  FollowerList,
  FollowingList,
  GenericForm,
  PostCaseScreen1Component,
  PostFilterScreen,
  Notification,
  CurofyJourney,
  CovidFeed,
  DiscussionComponent,
  EConsultComponent,
  DiseaseFeed,
  DrugDiscussions,
  ExpertInSights,
  ElesevierData,
  LearnMoreUpgrade,
} from './lazy';
import { getResourcesGenie } from '../actions/genie';
import {
  getDiscussionData,
  getDiseasePageData,
  getDrugPageData,
  getUserProfileData,
  getExpertInsights,
  getAllDiseasePageData,
} from '../actions/discussion';
import { getShortNewsCarousel } from '../actions/news';
import { fetchProfileViews, getElsevierData } from '../actions/extras';
import {
  getDoctorsCitySpecialty,
  getDoctorsForSearch,
} from '../actions/doctors';

const rootRoutes = [
  {
    path: '/curofy-now-part-of-roundglass-cross',
    component: LearnMoreUpgrade,
    isPremiumContent: false,
    renderSideProfile: false,
    renderHeaderDesktop: false,
    hideHeader: true,
    renderFooter: false,
  },
  {
    path: '/profileviews',
    component: ProfileViews,
    isPremiumContent: true,
    renderSideProfile: false,
    fetchInitialData: () => fetchProfileViews(),
  },
  {
    path: '/medical-events/:eventId',
    component: EventsDetails,
    renderHeaderMobile: false,
  },
  {
    path: '/medical-events',
    component: EventsList,
    renderHeaderMobile: false,
  },
  {
    path: '/e-consult',
    component: EConsultComponent,
    renderFooter: false,
    renderSearchOnHeader: false,
  },
  {
    path: '/elsevier-article/:articleId',
    component: ElesevierData,
    renderFooter: false,
    renderSearchOnHeader: false,
    renderSideProfile: false,
    hideHeader: true,
    isPremiumContent: true,
    hideAddToHomePopup: true,
    // fetchInitialData: req => {
    //   const setOfPaths = new Set(req.path.split('/'));
    //   const arrayOfPaths = Array.from(setOfPaths);
    //   return getElsevierData({ article_id: arrayOfPaths[2] });
    // },
  },
  {
    path: '/discussion/:discParam',
    component: DiscussDetails,
    renderFooter: true,
    fetchInitialData: req => {
      const setOfPaths = new Set(req.path.split('/'));
      const arrayOfPaths = Array.from(setOfPaths);
      return getDiscussionData(arrayOfPaths[2]);
    },
  },
  {
    path: '/doctors/:cityParams/:specialtyParams?',
    component: CitySpecialty,
    renderFooter: true,
    fetchInitialData: req => {
      const setOfPaths = new Set(req.path.split('/'));
      const arrayOfPaths = Array.from(setOfPaths);
      const [, , city = '', specialty = ''] = arrayOfPaths;
      const { page = 1 } = req.query;
      return getDoctorsCitySpecialty(city, specialty, page);
    },
  },
  {
    path: '/doctor_search',
    component: DoctorSearch,
    renderFooter: true,
    fetchInitialData: req => {
      const { page = 1, query = '' } = req.query;
      return getDoctorsForSearch(query, page);
    },
  },
  {
    path: '/genie/generic_form',
    component: GenericForm,
    isPremiumContent: true,
    renderNotification: false,
  },
  {
    path: '/genie/:tab_name',
    component: GenieSubTabs,
    isPremiumContent: true,
    // fetchInitialData: () => getResourcesGenie(),
  },
  {
    path: '/genie',
    component: GenieTab,
    isPremiumContent: true,
    fetchInitialData: () => getResourcesGenie(),
  },
  {
    path: '/genie',
    component: GenieTab,
    isPremiumContent: true,
    fetchInitialData: () => getResourcesGenie(),
  },
  {
    path: '/news/:newsId',
    component: NewsPage,
  },
  {
    path: '/news',
    component: ShortNewsCarousel,
    renderHeaderMobile: false,
    renderNotification: false,
    fetchInitialData: () => getShortNewsCarousel(-1, null),
  },
  {
    path: '/short-news',
    component: ShortNewsCarousel,
    renderHeaderMobile: false,
    renderNotification: false,
    fetchInitialData: () => getShortNewsCarousel(-1, null),
  },
  {
    path: '/cases/:specialty/:page?',
    component: FakeDiscussion,
  },
  {
    path: '/friends-found',
    component: CollegeFriendFound,
    isPremiumContent: true,
  },
  {
    path: '/college-friends',
    component: SearchCollegeFriend,
  },
  {
    path: '/bookmarks/cases',
    component: SavedCases,
    isPremiumContent: true,
  },
  {
    path: '/bookmarks/news',
    component: SavedNews,
    isPremiumContent: true,
  },
  {
    path: '/phonebook-friends',
    component: PhoneBookFriendsList,
    isPremiumContent: true,
    renderNotification: false,
    renderHeaderMobile: false,
  },
  {
    path: '/notification-task',
    component: NotificationTask,
    isPremiumContent: true,
    renderNotification: false,
    renderHeaderMobile: false,
  },
  {
    path: '/profilepic-task',
    component: ProfilePicTask,
    isPremiumContent: true,
    renderNotification: false,
    renderHeaderMobile: false,
  },
  {
    path: '/category/:category',
    component: CategoryDiscussions,
  },
  {
    path: '/:alternateUsername/cases',
    component: UserDiscussions,
  },
  {
    path: '/:alternateUsername/followers',
    component: FollowerList,
    isPremiumContent: true,
  },
  {
    path: '/notification',
    component: Notification,
    isPremiumContent: true,
    renderHeaderMobile: false,
    renderNotification: false,
  },
  {
    path: '/journey/:year',
    component: CurofyJourney,
    isPremiumContent: true,
    renderHeaderMobile: false,
    renderNotification: false,
  },
  {
    path: '/postscreen',
    component: PostCaseScreen1Component,
    isPremiumContent: true,
    renderHeaderMobile: false,
    renderNotification: false,
  },
  {
    path: '/selectFilterScreen',
    component: PostFilterScreen,
    isPremiumContent: true,
    renderHeaderMobile: false,
    renderNotification: false,
  },
  {
    path: '/covid-19',
    component: CovidFeed,
  },
  {
    path: '/disease/:disease_param',
    component: DiseaseFeed,
    fetchInitialData: req => {
      const setOfPaths = new Set(req.path.split('/'));
      const arrayOfPaths = Array.from(setOfPaths);
      // userDisease page is required only when req has tab param.
      if (Object.keys(req.query) && Object.keys(req.query).length) {
        return getAllDiseasePageData({
          page: 0,
          type: req.query.tab,
          diseaseId: arrayOfPaths[2],
        });
      }
      if (arrayOfPaths[2]) {
        return getDiseasePageData({ diseaseId: arrayOfPaths[2] });
      }
      return () => {};
    },
  },
  {
    path: '/drug-updates',
    component: DrugDiscussions,
    renderHeaderMobile: false,
    fetchInitialData: () => {
      return getDrugPageData({ page: 0 });
    },
  },
  {
    path: '/expert-insights',
    component: ExpertInSights,
    renderHeaderMobile: false,
    fetchInitialData: () => {
      return getExpertInsights({ page: 0 });
    },
  },
  {
    path: '/:alternateUsername/following',
    component: FollowingList,
    isPremiumContent: true,
  },
  {
    path: '/home',
    component: DiscussionComponent,
    isPremiumContent: true,
  },
  {
    path: '/doctor/:user_web_full_url',
    component: UserProfileCard,
    renderFooter: true,
    fetchInitialData: req => {
      const setOfPaths = new Set(req.path.split('/'));
      const arrayOfPaths = Array.from(setOfPaths);
      const userProfileFullUrl = arrayOfPaths[2];
      if (userProfileFullUrl.startsWith('dr')) {
        return getUserProfileData(userProfileFullUrl, 'direct');
      }
      return () => {};
    },
  },
  {
    path: '/:alternate_username',
    component: UserProfileCard,
    renderFooter: true,
    fetchInitialData: req => {
      const setOfPaths = new Set(req.path.split('/'));
      const arrayOfPaths = Array.from(setOfPaths);
      const alternateUsername = arrayOfPaths[1];
      if (alternateUsername.startsWith('dr')) {
        return getUserProfileData(alternateUsername, 'direct');
      }
      return () => {};
    },
  },
];

export default rootRoutes;
