import React, { useEffect, useState, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import NotFoundBanner from './NotFoundBanner';
import PopulateDiscussionLoader from './PopulateDiscussionLoader';
import GenericFormField from './GenericFormField';
import { useIsMobile } from '../actions/VerifyMobileAction';
import {
  fetchGenericFormData,
  submitGenericFormAction,
  noGenericFormFound,
} from '../actions/extras';
import { parseQueryParameter } from '../helpers/helperFunctions';
import { GENERIC_FORM } from '../reducers/extras';
import '../componentcss/genericform.css';
import styled from 'styled-components';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ './Feedback'),
  loading: () => null,
  modules: ['./Feedback'],
  webpack: () => [require.resolveWeak('./Feedback')],
});

const FormTopImage = styled.img`
  display: block;
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  padding-bottom: 16px;
`;

const FormHeader = styled.p`
  display: block;
  font-size: 20px;
  font-weight: bold;
  color: #263832;
`;

function getFormFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  return Object.prototype.hasOwnProperty.call(searchParams, 'form')
    ? searchParams.form
    : '';
}

const GenericForm = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { location } = useSelector(store => store.router);
  const { genericForm } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();
  const formToShow = getFormFromSearch(location.search);
  const isMobileViewport = useIsMobile();

  const formAttributes =
    genericForm.formName === formToShow ? genericForm : GENERIC_FORM;
  const { dataLoading, dataNotFound, loanForm, submitStatus } = formAttributes;

  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (formToShow.length === 0) {
      dispatch(noGenericFormFound(formToShow));
    } else {
      dispatch(fetchGenericFormData(formToShow));
    }
  }, []);

  useEffect(() => {
    if (loanForm.fields.length > 0) {
      const formfieldsInitialise = {};
      loanForm.fields.forEach(data => {
        if (data.input_type === 'radio') {
          formfieldsInitialise[data.name] = false;
        } else {
          formfieldsInitialise[data.name] = data.default;
        }
      });
      setFormData(formfieldsInitialise);
    }
  }, [loanForm]);

  function handleChange(event) {
    event.preventDefault();
    event.stopPropagation();
    if (event.target.type === 'checkbox') {
      setFormData({
        ...formData,
        [event.target.name]: event.target.checked,
      });
    } else if (event.target.type === 'select-multiple') {
      setFormData({
        ...formData,
        [event.target.name]: Array.from(event.target.options)
          .map(p => p.selected && p.value)
          .filter(Boolean),
      });
    } else {
      setFormData({
        ...formData,
        [event.target.name]: event.target.value,
      });
    }
  }

  function submitLoanForm(event) {
    event.preventDefault();
    event.stopPropagation();
    dispatch(submitGenericFormAction(formData, formToShow));
  }

  function getButtonToRender() {
    switch (submitStatus) {
      case 'INITIAL':
        return <input type="submit" className="btn submit-button" />;
      default:
        return <div className="btn submit-button">{submitStatus}</div>;
    }
  }

  function getComponentToRender() {
    if (dataNotFound) {
      return <NotFoundBanner title="Page Not Found" />;
    }
    if (dataLoading) {
      return <PopulateDiscussionLoader />;
    }
    return (
      <Fragment>
        {loanForm.top_image && <FormTopImage src={loanForm.top_image} />}
        <form onSubmit={submitLoanForm}>
          <FormHeader>{loanForm.header}</FormHeader>
          <div className="form-group">
            {loanForm.fields.map(formData => (
              <GenericFormField
                key={formData.display_name}
                form={formData}
                _handleChange={handleChange}
              />
            ))}
            <p className="font-color-263832">{loanForm.sub_text}</p>
            {getButtonToRender()}
          </div>
        </form>
      </Fragment>
    );
  }

  const formTitle = formToShow
    .split('_')
    .map(x => x.charAt(0).toUpperCase() + x.slice(1))
    .join(' ');
  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{`Curofy Form ${formTitle}| Curofy`}</title>
        <meta
          property="og:title"
          content={`Curofy Form ${formTitle}| Curofy`}
        />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding generic-form-component">
        {submitStatus === 'SUBMITTED' ? (
          <NotFoundBanner title="Thank You" />
        ) : (
          getComponentToRender()
        )}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {OtpVerified && !isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default GenericForm;
