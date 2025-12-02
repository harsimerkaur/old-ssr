import React, { Fragment } from 'react';
import { useDispatch } from 'react-redux';
import MeExtrasFormat from './MeExtrasFormat';
import ShortNewsIcon from '../icons/ShortNewsIcon';
import MyCasesIcon from '../icons/MyCasesIcon';
import SavedCases from '../icons/SavedCases';
import SavedNews from '../icons/SavedNews';
import LogoutIcon from '../icons/LogoutIcon';
import ShareCircle from '../icons/ShareCircle';
import College from '../icons/College';
import { logoutUser } from '../../actions/authentication';

const medicalNews = () => ({
  title: 'Medical News',
  children: [
    {
      displayIcon: <ShortNewsIcon />,
      displayText: 'Short News',
      linked: '/short-news',
    },
  ],
});

const discussion = alternateUsername => ({
  title: 'Discussion',
  children: [
    {
      displayIcon: <MyCasesIcon />,
      displayText: 'My Cases',
      linked: `/${alternateUsername}/cases`,
    },
  ],
});

const favourites = () => ({
  title: 'Favourites',
  children: [
    {
      displayIcon: <SavedCases />,
      displayText: 'Saved Cases',
      linked: '/bookmarks/cases',
    },
    {
      displayIcon: <SavedNews />,
      displayText: 'Saved News',
      linked: '/bookmarks/news',
    },
  ],
});

const facebook = (fbName, fbProfilePic) => {
  if (fbName.length === 0 || fbProfilePic.length === 0) {
    return null;
  }
  const fbProps = {
    title: 'Facebook',
    children: [
      {
        displayIcon: <img key={fbName} src={fbProfilePic} alt={fbName} />,
        displayTitle: 'Connected as',
        displayText: fbName,
      },
    ],
  };
  return <MeExtrasFormat {...fbProps} />;
};

const shareCurofy = myShareInfo => {
  const childrenArray = [
    {
      displayIcon: <College />,
      displayText: 'Find your college friends/alumni',
      linked: '/college-friends',
    },
  ];
  if (
    myShareInfo &&
    myShareInfo.general &&
    Object.keys(myShareInfo.general).length > 0
  ) {
    childrenArray.unshift({
      displayIcon: <ShareCircle />,
      displayText: 'Invite Friends',
      customComponent: child => (
        <a
          href={`https://api.whatsapp.com/send?text=${myShareInfo.general.text}`}
          target="_blank"
          className="format-data"
          data-text={myShareInfo.general.text}
          data-action="share/whatsapp/share"
          rel="noopener noreferrer"
          data-platform="whatsapp"
        >
          {child}
        </a>
      ),
    });
  }
  return {
    title: 'Share Curofy',
    children: childrenArray,
  };
};

const logoutAction = dispatch => ({
  children: [
    {
      displayIcon: <LogoutIcon />,
      displayText: 'Logout',
      linked: '/login',
      onClick: () => {
        dispatch(logoutUser());
      },
    },
  ],
});

const MeExtras = ({
  alternateUsername = '',
  fbName = '',
  fbProfilePic = '',
  myShareInfo = { general: {} },
}) => {
  const dispatch = useDispatch();
  return (
    <Fragment>
      <MeExtrasFormat {...medicalNews()} />
      <MeExtrasFormat {...discussion(alternateUsername)} />
      <MeExtrasFormat {...favourites()} />
      {facebook(fbName, fbProfilePic)}
      <MeExtrasFormat {...shareCurofy(myShareInfo)} />
      <MeExtrasFormat {...logoutAction(dispatch)} />
    </Fragment>
  );
};

export default MeExtras;
