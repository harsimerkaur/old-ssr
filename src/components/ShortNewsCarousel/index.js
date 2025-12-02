import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import Loadable from 'react-loadable';
import ShortNewsHelmet from './ShortNewsHelmet';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import '../../componentcss/shortnewscarousel.css';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const ShortNewsMobile = Loadable({
  loader: () =>
    import(/* webpackChunkName: "shortnewsmobile" */ './ShortNewsMobile'),
  loading: () => null,
  modules: ['./ShortNewsMobile'],
  webpack: () => [require.resolveWeak('./ShortNewsMobile')],
});

const ShortNewsWeb = Loadable({
  loader: () => import(/* webpackChunkName: "shortnewsweb" */ './ShortNewsWeb'),
  loading: () => null,
  modules: ['./ShortNewsWeb'],
  webpack: () => [require.resolveWeak('./ShortNewsWeb')],
});

const ShortNewsCarousel = () => {
  const isMobileViewport = useIsMobile();
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  return (
    <Fragment>
      <ShortNewsHelmet />
      <div
        className={`col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding short-news-carousel-component ${
          isMobileViewport ? 'short-news-mobile' : 'short-news-desktop'
        }`}
      >
        {isMobileViewport ? <ShortNewsMobile /> : <ShortNewsWeb />}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default ShortNewsCarousel;
