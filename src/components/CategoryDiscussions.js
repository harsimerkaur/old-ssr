import React, { Fragment, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import PopulateDiscussion from './PopulateDiscussion';
import {
  getDiscussionswithFilters,
  clearDiscussions,
} from '../actions/discussion';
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

const CategoryDiscussions = ({ match }) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { selectedFilter, userTaskDetail = {} } = useSelector(
    store => store.discussionReducer
  );
  const { category } = match.params;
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
    let filters = {};
    if (selectedFilter.length > 0) {
      let selectedValue = selectedFilter;
      const hasNumber = /\d/;
      if (hasNumber.test(selectedValue)) {
        selectedValue = JSON.parse(selectedValue);
      }
      filters = {
        discuss_filter: JSON.stringify([selectedValue]),
      };
    }
    dispatch(
      getDiscussionswithFilters({
        ...extraParams,
        ...filters,
        category_id: category.split('--')[0],
      })
    );
  }

  const showTaskCard = Object.keys(userTaskDetail).length > 0;

  return (
    <Fragment>
      <Helmet>
        <title>Discover medical cases on Curofy | Join the Community</title>
        <meta
          name="description"
          content="Curofy is a Doctors networking app that enables chat and case discussions. With Curofy, Doctors can easily find other Doctors, chat with them, and connect to collaborate on patient cases and referrals."
        />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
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

export default CategoryDiscussions;
