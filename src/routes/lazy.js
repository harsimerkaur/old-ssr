import Loadable from 'react-loadable';

export const ProfileViews = Loadable({
  loader: () =>
    import(/* webpackChunkName: "profileviews" */ '../components/ProfileViews'),
  loading: () => null,
  modules: ['../components/ProfileViews'],
  webpack: () => [require.resolveWeak('../components/ProfileViews')],
});

export const EConsultComponent = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "econsult" */ '../components/EConsultComponent'
    ),
  loading: () => null,
  modules: ['../components/EventsDetails'],
  webpack: () => [require.resolveWeak('../components/EConsultComponent')],
});

export const EventsDetails = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "eventsdetails" */ '../components/EventsDetails'
    ),
  loading: () => null,
  modules: ['../components/EventsDetails'],
  webpack: () => [require.resolveWeak('../components/EventsDetails')],
});

export const EventsList = Loadable({
  loader: () =>
    import(/* webpackChunkName: "eventslist" */ '../components/EventsList'),
  loading: () => null,
  modules: ['../components/EventsList'],
  webpack: () => [require.resolveWeak('../components/EventsList')],
});

export const DiscussDetails = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "discussdetails" */ '../components/DiscussDetails'
    ),
  loading: () => null,
  modules: ['../components/DiscussDetails'],
  webpack: () => [require.resolveWeak('../components/DiscussDetails')],
});

export const CitySpecialty = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "cityspecialty" */ '../components/CitySpecialty'
    ),
  loading: () => null,
  modules: ['../components/CitySpecialty'],
  webpack: () => [require.resolveWeak('../components/CitySpecialty')],
});

export const DoctorSearch = Loadable({
  loader: () =>
    import(/* webpackChunkName: "doctorsearch" */ '../components/DoctorSearch'),
  loading: () => null,
  modules: ['../components/DoctorSearch'],
  webpack: () => [require.resolveWeak('../components/DoctorSearch')],
});

export const GenericForm = Loadable({
  loader: () =>
    import(/* webpackChunkName: "genericform" */ '../components/GenericForm'),
  loading: () => null,
  modules: ['../components/GenericForm'],
  webpack: () => [require.resolveWeak('../components/GenericForm')],
});

export const GenieTab = Loadable({
  loader: () =>
    import(/* webpackChunkName: "genietab" */ '../components/GenieTab'),
  loading: () => null,
  modules: ['../components/GenieTab'],
  webpack: () => [require.resolveWeak('../components/GenieTab')],
});

export const GenieSubTabs = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "geniesubtab" */ '../components/GenieTab/GenieSubTab'
    ),
  loading: () => null,
  modules: ['../components/GenieTab/GenieSubTab'],
  webpack: () => [require.resolveWeak('../components/GenieTab/GenieSubTab')],
});

export const ShortNewsCarousel = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "shortnewscarousel" */ '../components/ShortNewsCarousel'
    ),
  loading: () => null,
  modules: ['../components/ShortNewsCarousel'],
  webpack: () => [require.resolveWeak('../components/ShortNewsCarousel')],
});

export const NewsPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "newspage" */ '../components/NewsPage'),
  loading: () => null,
  modules: ['../components/NewsPage'],
  webpack: () => [require.resolveWeak('../components/NewsPage')],
});

export const FakeDiscussion = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "fakediscussion" */ '../components/FakeDiscussion'
    ),
  loading: () => null,
  modules: ['../components/FakeDiscussion'],
  webpack: () => [require.resolveWeak('../components/FakeDiscussion')],
});

export const CollegeFriendFound = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "collegefriendfound" */ '../components/CollegeFriendFound'
    ),
  loading: () => null,
  modules: ['../components/CollegeFriendFound'],
  webpack: () => [require.resolveWeak('../components/CollegeFriendFound')],
});

export const SearchCollegeFriend = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "searchcollegefriend" */ '../components/SearchCollegeFriend'
    ),
  loading: () => null,
  modules: ['../components/SearchCollegeFriend'],
  webpack: () => [require.resolveWeak('../components/SearchCollegeFriend')],
});

export const UserProfileCard = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "userprofilecard" */ '../components/UserProfileCard'
    ),
  loading: () => null,
  modules: ['../components/UserProfileCard'],
  webpack: () => [require.resolveWeak('../components/UserProfileCard')],
});

export const PageNotFound = Loadable({
  loader: () =>
    import(/* webpackChunkName: "pagenotfound" */ '../components/PageNotFound'),
  loading: () => null,
  modules: ['../components/PageNotFound'],
  webpack: () => [require.resolveWeak('../components/PageNotFound')],
});

export const Notification = Loadable({
  loader: () =>
    import(/* webpackChunkName: "notification" */ '../components/Notification'),
  loading: () => null,
  modules: ['../components/Notification'],
  webpack: () => [require.resolveWeak('../components/Notification')],
});

export const CurofyJourney = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "curofyjourney" */ '../components/CurofyJourney'
    ),
  loading: () => null,
  modules: ['../components/CurofyJourney'],
  webpack: () => [require.resolveWeak('../components/CurofyJourney')],
});

export const RGCross = Loadable({
  loader: () =>
    import(/* webpackChunkName: "rgcross" */ '../components/RGCross'),
  loading: () => null,
  modules: ['../components/RGCross'],
  webpack: () => [require.resolveWeak('../components/RGCross')],
});

/* with prefix routes below */
export const OnboardingWrapper = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "onboardingwrapper" */ '../components/Onboarding/OnboardingWrapper'
    ),
  loading: () => null,
  modules: ['../components/Onboarding/OnboardingWrapper'],
  webpack: () => [
    require.resolveWeak('../components/Onboarding/OnboardingWrapper'),
  ],
});

export const OTPNew = Loadable({
  loader: () =>
    import(/* webpackChunkName: "otpnew" */ '../components/Onboarding/OTPNew'),
  loading: () => null,
  modules: ['../components/Onboarding/OTPNew'],
  webpack: () => [require.resolveWeak('../components/Onboarding/OTPNew')],
});

export const LoginNewFb = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "loginnewfb" */ '../components/Onboarding/LoginNewFb'
    ),
  loading: () => null,
  modules: ['../components/Onboarding/LoginNewFb'],
  webpack: () => [require.resolveWeak('../components/Onboarding/LoginNewFb')],
});

export const SignUpSpecialty = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "signupspecialty" */ '../components/Onboarding/SignUpSpecialty'
    ),
  loading: () => null,
  modules: ['../components/Onboarding/SignUpSpecialty'],
  webpack: () => [
    require.resolveWeak('../components/Onboarding/SignUpSpecialty'),
  ],
});

export const SignUpDetails = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "signupdetails" */ '../components/Onboarding/SignUpDetails'
    ),
  loading: () => null,
  modules: ['../components/Onboarding/SignUpDetails'],
  webpack: () => [
    require.resolveWeak('../components/Onboarding/SignUpDetails'),
  ],
});

export const SavedCases = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "savedcases" */ '../components/Bookmarked/SavedCases'
    ),
  loading: () => null,
  modules: ['../components/Bookmarked/SavedCases'],
  webpack: () => [require.resolveWeak('../components/Bookmarked/SavedCases')],
});

export const SavedNews = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "savednews" */ '../components/Bookmarked/SavedNews'
    ),
  loading: () => null,
  modules: ['../components/Bookmarked/SavedNews'],
  webpack: () => [require.resolveWeak('../components/Bookmarked/SavedNews')],
});

export const PhoneBookFriendsList = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "phonebookfriendslist" */ '../components/LoginTasks/PhoneBookFriendsList'
    ),
  loading: () => null,
  modules: ['../components/LoginTasks/PhoneBookFriendsList'],
  webpack: () => [
    require.resolveWeak('../components/LoginTasks/PhoneBookFriendsList'),
  ],
});

export const NotificationTask = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "notificationtask" */ '../components/LoginTasks/NotificationTask'
    ),
  loading: () => null,
  modules: ['../components/LoginTasks/NotificationTask'],
  webpack: () => [
    require.resolveWeak('../components/LoginTasks/NotificationTask'),
  ],
});

export const ProfilePicTask = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "profilepictask" */ '../components/LoginTasks/ProfilePicTask'
    ),
  loading: () => null,
  modules: ['../components/LoginTasks/ProfilePicTask'],
  webpack: () => [
    require.resolveWeak('../components/LoginTasks/ProfilePicTask'),
  ],
});

// quiz
export const QuizChallengeStart = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "quizchallengestart" */ '../components/QuizChallengeStart'
    ),
  loading: () => null,
  modules: ['../components/QuizChallengeStart'],
  webpack: () => [require.resolveWeak('../components/QuizChallengeStart')],
});

export const QuizChallenge = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "quizchallenge" */ '../components/QuizChallenge'
    ),
  loading: () => null,
  modules: ['../components/QuizChallenge'],
  webpack: () => [require.resolveWeak('../components/QuizChallenge')],
});

export const QuizQuestions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "quizquestions" */ '../components/QuizQuestions'
    ),
  loading: () => null,
  modules: ['../components/QuizQuestions'],
  webpack: () => [require.resolveWeak('../components/QuizQuestions')],
});

export const QuizResult = Loadable({
  loader: () =>
    import(/* webpackChunkName: "quizresult" */ '../components/QuizResult'),
  loading: () => null,
  modules: ['../components/QuizResult'],
  webpack: () => [require.resolveWeak('../components/QuizResult')],
});

export const QuizLeaderboard = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "quizleaderboard" */ '../components/QuizLeaderboard'
    ),
  loading: () => null,
  modules: ['../components/QuizLeaderboard'],
  webpack: () => [require.resolveWeak('../components/QuizLeaderboard')],
});

export const CategoryDiscussions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "categorydiscussions" */ '../components/CategoryDiscussions'
    ),
  loading: () => null,
  modules: ['../components/CategoryDiscussions'],
  webpack: () => [require.resolveWeak('../components/CategoryDiscussions')],
});

export const UserDiscussions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "userdiscussions" */ '../components/UserDiscussions'
    ),
  loading: () => null,
  modules: ['../components/UserDiscussions'],
  webpack: () => [require.resolveWeak('../components/UserDiscussions')],
});

export const FollowerList = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "followerlist" */ '../components/UserConnections/FollowerList'
    ),
  loading: () => null,
  modules: ['../components/UserConnections/FollowerList'],
  webpack: () => [
    require.resolveWeak('../components/UserConnections/FollowerList'),
  ],
});

export const FollowingList = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "followinglist" */ '../components/UserConnections/FollowingList'
    ),
  loading: () => null,
  modules: ['../components/UserConnections/FollowingList'],
  webpack: () => [
    require.resolveWeak('../components/UserConnections/FollowingList'),
  ],
});

export const PostCaseScreen1Component = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "postcasescreen1" */ '../components/PostCaseScreen1Component'
    ),
  loading: () => null,
  modules: ['../components/PostCaseScreen1Component'],
  webpack: () => [
    require.resolveWeak('../components/PostCaseScreen1Component'),
  ],
});

export const PostFilterScreen = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "postfilter" */ '../components/PostFilterScreen'
    ),
  loading: () => null,
  modules: ['../components/PostFilterScreen'],
  webpack: () => [require.resolveWeak('../components/PostFilterScreen')],
});

export const CovidFeed = Loadable({
  loader: () =>
    import(/* webpackChunkName: "covidfeed" */ '../components/CovidFeed'),
  loading: () => null,
  modules: ['../components/CovidFeed'],
  webpack: () => [require.resolveWeak('../components/CovidFeed')],
});

export const HomePage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "homepage" */ '../components/HomePage'),
  loading: () => null,
  modules: ['../components/HomePage'],
  webpack: () => [require.resolveWeak('../components/HomePage')],
});

export const DiscussionComponent = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "discussioncomp" */ '../components/DiscussionComponent'
    ),
  loading: () => null,
  modules: ['../components/DiscussionComponent'],
  webpack: () => [require.resolveWeak('../components/DiscussionComponent')],
});

export const LeadGeneration = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "leadgenerationcomp" */ '../components/LeadGeneration'
    ),
  loading: () => null,
  modules: ['../components/LeadGeneration'],
  webpack: () => [require.resolveWeak('../components/LeadGeneration')],
});

export const DiseaseFeed = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "diseasefeedcomp" */ '../components/DiseaseFeed'
    ),
  loading: () => null,
  modules: ['../components/DiseaseFeed'],
  webpack: () => [require.resolveWeak('../components/DiseaseFeed')],
});

export const DrugDiscussions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "drugDiscussionsComp" */ '../components/DrugDiscussions'
    ),
  loading: () => null,
  modules: ['../components/DrugDiscussions'],
  webpack: () => [require.resolveWeak('../components/DrugDiscussions')],
});

export const ExpertInSights = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "ExpertInsightComp" */ '../components/ExpertInsights'
    ),
  loading: () => null,
  modules: ['../components/ExpertInsights'],
  webpack: () => [require.resolveWeak('../components/ExpertInsights')],
});

export const ElesevierData = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "ElsevierDataComp" */ '../components/ElsevierData'
    ),
  loading: () => null,
  modules: ['../components/ElsevierData'],
  webpack: () => [require.resolveWeak('../components/ElsevierData')],
});

export const LearnMoreUpgrade = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "learnmoreupgrade" */ '../components/LearnMore/Upgrade'
    ),
  loading: () => null,
  modules: ['../components/LearnMore/Upgrade'],
  webpack: () => [require.resolveWeak('../components/LearnMore/Upgrade')],
});
