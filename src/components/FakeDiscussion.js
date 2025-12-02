import React, { Fragment, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import PopulateDiscussion from './PopulateDiscussion';
import LoanPopup from './LoanPopup';
import Modal, { useModal } from './helpers/Modal';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { useComponentWillMount } from '../helpers/helperHooks';
import { parseQueryParameter } from '../helpers/helperFunctions';
import {
  clearDiscussions,
  getDiscussionswithFilters,
} from '../actions/discussion';
import { getColor } from '../styled/variables';
import '../stylesheets/fakediscussion.scss';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

const FormHeader = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  padding: 0 32px 0 40px;
  margin: 0;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const FormEmptyHeader = styled.div``;

function getFormFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  return Object.prototype.hasOwnProperty.call(searchParams, 'form')
    ? searchParams.form
    : '';
}

const FakeDiscussion = ({ match }) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { location } = useSelector(store => store.router);
  const { loanForm } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();
  const [formToShow, setFormToShow] = useState(
    getFormFromSearch(location.search)
  );

  const [formModal, toggleModal] = useModal();

  const { specialty, page } = match.params;
  const isMobileViewport = useIsMobile();

  useEffect(() => {
    const windowForm = getFormFromSearch(window.location.search);
    if (windowForm.length > 0) {
      toggleModal();
    }
    setFormToShow(windowForm);
  }, []);

  function emptyDiscussionsInStore() {
    dispatch(clearDiscussions('', false));
  }

  // useComponentWillMount(emptyDiscussionsInStore);
  useEffect(() => {
    return emptyDiscussionsInStore;
  }, []);

  function fetchDiscussions(extraParams) {
    dispatch(
      getDiscussionswithFilters({
        ...extraParams,
        discuss_filter_names: JSON.stringify([
          specialty.replace(/-/g, ' ').toString(),
        ]),
      })
    );
  }

  return (
    <Fragment>
      <Helmet>
        <title>Discover 10000+ {specialty} cases | Join the Community</title>
        <meta
          name="description"
          content={`10000+ ${specialty} clinical cases at one place to make sure your learning never stops. Join the ${specialty} community!`}
        />
      </Helmet>
      <Modal
        {...formModal}
        wrapperClassName="cases-form-wrapper"
        headerJSX={
          loanForm.header ? (
            <FormHeader>{loanForm.header}</FormHeader>
          ) : (
            <FormEmptyHeader />
          )
        }
      >
        <LoanPopup formToShow={formToShow} toggleModal={toggleModal} />
      </Modal>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <PopulateDiscussion
          fetchDiscussions={fetchDiscussions}
          asFeed={!page}
          filterPage={page || ''}
          source="specialty-cases"
        />
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default FakeDiscussion;
