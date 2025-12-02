import React from 'react';
import DiscussTab from '../icons/DiscussTab';
import CoronaIcon from '../icons/CoronaIcon';
import NewsTab from '../icons/NewsTab';
import QuizTab from '../icons/QuizTab';
import GenieTab from '../icons/GenieTab';
import GooglePlay from '../icons/GooglePlay';
import AppleStore from '../icons/AppleStore';
// import Conference from '../icons/Conference';
import { ANDROID_APP_URL, IOS_APP_URL } from '../../constants/CompanyData';

const appLinks = [
  {
    title: 'Android App',
    icon: (
      <GooglePlay className="sidebar-main-link-icon sidebar-main-link-fill" />
    ),
    route: ANDROID_APP_URL,
    isExternal: true,
    asRouteLink: false,
  },
  {
    title: 'iOS App',
    icon: (
      <AppleStore className="sidebar-main-link-icon sidebar-main-link-fill" />
    ),
    route: IOS_APP_URL,
    isExternal: true,
    asRouteLink: false,
  },
];

export const loggedInLinks = [
  {
    title: 'Discuss',
    icon: <DiscussTab className="sidebar-main-link-icon" />,
    route: '/home',
    isExternal: false,
    asRouteLink: true,
  },
  {
    title: 'Covid-19',
    icon: <CoronaIcon className="sidebar-main-link-icon" />,
    route: '/covid-19',
    isExternal: false,
    asRouteLink: true,
  },
  {
    title: 'News',
    icon: <NewsTab className="sidebar-main-link-icon" />,
    route: '/news',
    isExternal: false,
    asRouteLink: true,
  },
  {
    title: 'Quiz',
    icon: <QuizTab className="sidebar-main-link-icon" />,
    route: '/quiz',
    isExternal: false,
    asRouteLink: true,
  },
  {
    title: 'Genie',
    icon: <GenieTab className="sidebar-main-link-icon" />,
    route: '/genie',
    isExternal: false,
    asRouteLink: true,
  },
  ...appLinks,
];

export const notLoggedInLinks = [
  {
    title: 'Covid-19',
    icon: <CoronaIcon className="sidebar-main-link-icon" />,
    route: '/covid-19',
    isExternal: false,
    asRouteLink: true,
  },
  {
    title: 'News',
    icon: <NewsTab className="sidebar-main-link-icon" />,
    route: '/news',
    isExternal: false,
    asRouteLink: true,
  },
  // {
  //   title: 'Medical Events',
  //   icon: (
  //     <Conference className="sidebar-main-link-icon sidebar-main-link-fill" />
  //   ),
  //   route: '/medical-events',
  //   isExternal: false,
  //   asRouteLink: true,
  // },
  ...appLinks,
];

export const otherLinks = [
  // {
  //   title: 'People',
  //   icon: null,
  //   route: 'https://curofy.com/people',
  //   isExternal: true,
  //   asRouteLink: false,
  // },
  // {
  //   title: 'Hiring',
  //   icon: null,
  //   route: 'https://curofy.com/hiring',
  //   isExternal: true,
  //   asRouteLink: false,
  // },
  {
    title: 'Recruiter',
    icon: null,
    route: 'https://recruiter.curofy.com',
    isExternal: true,
    asRouteLink: false,
  },
  // {
  //   title: 'Blog',
  //   icon: null,
  //   route: 'https://blog.curofy.com',
  //   isExternal: true,
  //   asRouteLink: false,
  // },
  // {
  //   title: 'Press',
  //   icon: null,
  //   route: 'https://curofy.com/press',
  //   isExternal: true,
  //   asRouteLink: false,
  // },
  // {
  //   title: 'Medtech',
  //   icon: null,
  //   route: 'https://dealers.curofy.com',
  //   isExternal: true,
  //   asRouteLink: false,
  // },
];
