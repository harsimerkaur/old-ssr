import React, { Fragment, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import StartDiscussion from './StartDiscussion';
import PopulateDiscussion from './PopulateDiscussion';
import { getDiscussionsByUser, clearDiscussions } from '../actions/discussion';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { useComponentWillMount } from '../helpers/helperHooks';

const UserTaskCard = Loadable({
  loader: () => import(/* webpackChunkName: "usertaskcard" */ './UserTaskCard'),
  loading: () => null,
  modules: ['./UserTaskCard'],
  webpack: () => [require.resolveWeak('./UserTaskCard')],
});

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

const UserDiscussions = ({ match }) => {
  const { OtpVerified, RGFeed, profile } = useSelector(
    store => store.authenticationReducer
  );
  const { userTaskDetail = {} } = useSelector(store => store.discussionReducer);
  const { alternateUsername } = match.params;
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
    dispatch(
      getDiscussionsByUser({
        ...extraParams,
        user: alternateUsername,
      })
    );
  }

  const showTaskCard = Object.keys(userTaskDetail).length > 0;

  return (
    <Fragment>
      <Helmet>
        <title>
          Discover medical cases by {alternateUsername} | Join the Community
        </title>
        <meta
          name="description"
          content={`Medical cases by ${alternateUsername} at one place to make sure your learning never stops. Join the Curofy community!`}
        />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {RGFeed === false &&
        OtpVerified &&
        profile &&
        profile.user &&
        profile.user.alternate_username === alternateUsername ? (
          <StartDiscussion />
        ) : null}
        <PopulateDiscussion
          fetchDiscussions={fetchDiscussions}
          source="category-discussions"
        />
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {showTaskCard && <UserTaskCard />}
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default UserDiscussions;
