import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MeDescription from './MeDescription';
import MeStats from './MeStats';
import MeProfileViews from './MeProfileViews';
import ArrowRight from '../icons/ArrowRight';
import MeProfileStats from './MeProfileStats';
import MeExtras from './MeExtras';
import '../../componentcss/more-profile.css';

const MeScreen = () => {
  const { profile } = useSelector(store => store.authenticationReducer);
  const {
    user,
    profile_complete_percentage: profileCompletePercentage,
    fb_name: fbName,
    fb_profile_pic: fbProfilePic,
    share_info: shareInfo = { general: {} },
  } = profile;

  const {
    alternate_username: alternateUsername,
    no_followers: noFollowers,
    no_following: noFollowing,
    no_cases: noCases,
    no_answers: noAnswers,
    user_web_full_url: userWebFullUrl,
  } = user;

  return (
    <div className="me-screen-component">
      <MeDescription {...user} />
      <MeStats
        noFollowers={noFollowers}
        noFollowing={noFollowing}
        noCases={noCases}
        noAnswers={noAnswers}
      />
      {alternateUsername !== '' && <MeProfileViews />}
      <Link to={`/doctor/${userWebFullUrl}`} className="me-view-profile">
        My Complete Profile
        <ArrowRight className="me-profile-arrow" />
      </Link>
      <MeProfileStats completePercent={profileCompletePercentage} />
      <MeExtras
        alternateUsername={alternateUsername}
        fbName={fbName}
        fbProfilePic={fbProfilePic}
        myShareInfo={shareInfo}
      />
    </div>
  );
};

export default MeScreen;
