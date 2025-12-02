import React, { Fragment, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import PopulateDiscussion from './PopulateDiscussion';
import { getCoronaCases, clearDiscussions } from '../actions/discussion';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { useComponentWillMount } from '../helpers/helperHooks';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

const CovidFeed = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  function emptyDiscussionsInStore() {
    dispatch(clearDiscussions(undefined, false));
  }

  useComponentWillMount(emptyDiscussionsInStore);
  useEffect(() => {
    return emptyDiscussionsInStore;
  }, []);

  function fetchDiscussions(extraParams) {
    dispatch(getCoronaCases(extraParams));
  }

  return (
    <Fragment>
      <Helmet>
        <title>Discover Covid-19 cases | Join the Community</title>
        <meta
          name="description"
          content="Introducing Covid-19, Don’t read random information, Authoritative evidence based discussion. Join the Curofy community!"
        />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <PopulateDiscussion
          fetchDiscussions={fetchDiscussions}
          source="category-discussions"
        />
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default CovidFeed;
