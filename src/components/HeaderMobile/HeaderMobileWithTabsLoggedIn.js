import React from 'react';
import HeaderTabMobile from './HeaderTabMobile';

const HeaderMobileWithTabsLoggedIn = () => {
  return (
    <div className="menu-header-wrapper-mob" data-scrolling={2}>
      <HeaderTabMobile toRoute="/home" tabTrack="discuss" tabName="DISCUSS" />
      <HeaderTabMobile
        toRoute="/covid-19"
        tabTrack="covid-19"
        tabName="COVID-19"
      />
      <HeaderTabMobile toRoute="/news" tabTrack="news" tabName="NEWS" />
      <HeaderTabMobile toRoute="/quiz" tabTrack="quiz" tabName="QUIZ" />
      <HeaderTabMobile toRoute="/genie" tabTrack="genie" tabName="GENIE" />
      {/* <HeaderTabMobile
        toRoute="/medical-events"
        tabTrack="events"
        tabName="EVENTS"
      /> */}
    </div>
  );
};

export default HeaderMobileWithTabsLoggedIn;
