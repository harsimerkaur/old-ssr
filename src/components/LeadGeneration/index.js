import React, { useEffect, useState, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import LoaderPlaceholder from '../PopulateDiscussion/LoaderPlaceholder';
import { getLoanForm, submitLoanGenericFormAction } from '../../actions/extras';
import { getColor } from '../../styled/variables';
import '../../componentcss/discussioncard-login.css';
import { fixPage } from '../../helpers/helperFunctions';
import Helmet from 'react-helmet';
import '../../componentcss/genericform.css';
import { useParams } from 'react-router-dom';

const InputTextField = Loadable({
  loader: () =>
    import(/* webpackChunkName: "inputfield" */ '../formFields/InputTextField'),
  loading: () => null,
  modules: ['../formFields/InputTextField'],
  webpack: () => [require.resolveWeak('../formFields/InputTextField')],
});

const TextAreaField = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "textareafield" */ '../formFields/TextAreaField'
    ),
  loading: () => null,
  modules: ['../formFields/TextAreaField'],
  webpack: () => [require.resolveWeak('../formFields/TextAreaField')],
});

const DropdownSelect = Loadable({
  loader: () =>
    import(/* webpackChunkName: "dropdown" */ '../formFields/DropdownSelect'),
  loading: () => null,
  modules: ['../formFields/DropdownSelect'],
  webpack: () => [require.resolveWeak('../formFields/DropdownSelect')],
});

const Checkbox = Loadable({
  loader: () =>
    import(/* webpackChunkName: "checkbox" */ '../formFields/CheckBox'),
  loading: () => null,
  modules: ['../formFields/CheckBox'],
  webpack: () => [require.resolveWeak('../formFields/CheckBox')],
});

const FormTopImage = styled.img`
  display: block;
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  padding-bottom: 16px;
`;

const Form = styled.form`
  select,
  input {
    font-size: 16px;
    outline: 0;
  }
  input {
    border: 1px solid ${({ theme }) => getColor(theme).divider};
    height: 40px;
    padding: 10px;
  }
  .flex-loan {
    display: flex;
    flex-direction: column;
    padding: 0 0 16px;
    label {
      font-size: 16px;
    }
  }
  .flex-loan-row {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
    label {
      font-size: 14px;
      margin: 0;
      margin-left: 8px;
    }
  }
`;

const SubmitButton = styled.input`
  ${Form} & {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.2px;
    color: ${({ theme }) => getColor(theme).background.paper};
    width: 100%;
    background-color: ${({ theme }) => getColor(theme).base};
    text-decoration: none;
    border-radius: 4px;
    outline: none;
    padding: 8px;
    &:hover {
      color: ${({ theme }) => getColor(theme).background.paper};
    }
  }
`;

const SubText = styled.p`
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const LeadGeneration = ({ toggleModal = () => {} }) => {
  const { loanForm } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({});
  const formToShow = useParams();

  useEffect(() => {
    dispatch(getLoanForm(formToShow['form'], toggleModal));
    fixPage(true, true);
    return () => {
      fixPage(false, false);
    };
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
    dispatch(
      submitLoanGenericFormAction({
        ...formData,
        ...formToShow,
      })
    );
  }
  if (loanForm.fields.length === 0) {
    return (
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <LoaderPlaceholder />
      </div>
    );
  }

  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{`Curofy Form | Curofy`}</title>
        <meta property="og:title" content={`Curofy Form | Curofy`} />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding generic-form-component">
        {loanForm.top_image && <FormTopImage src={loanForm.top_image} />}
        <Form onSubmit={submitLoanForm}>
          {loanForm.fields.map(form => {
            if (form.input_type === 'text') {
              return (
                <InputTextField
                  key={form.display_name}
                  name={form.name}
                  display_name={form.display_name}
                  required={form.required}
                  _handleChange={handleChange}
                  _default={form.default}
                />
              );
            }
            if (form.input_type === 'big_text') {
              return (
                <TextAreaField
                  key={form.display_name}
                  name={form.name}
                  display_name={form.display_name}
                  required={form.required}
                  _handleChange={handleChange}
                  _default={form.default}
                />
              );
            }
            if (form.input_type === 'dropdown') {
              return (
                <DropdownSelect
                  key={form.display_name}
                  name={form.name}
                  display_name={form.display_name}
                  required={form.required}
                  val={form.values}
                  _handleChange={handleChange}
                  _default={form.default}
                />
              );
            }
            if (form.input_type === 'multiple_dropdown') {
              return (
                <DropdownSelect
                  key={form.display_name}
                  name={form.name}
                  display_name={form.display_name}
                  required={form.required}
                  val={form.values}
                  _handleChange={handleChange}
                  _default={form.default}
                  multipleSelect={true}
                />
              );
            }

            if (form.input_type === 'radio') {
              return (
                <Checkbox
                  key={form.display_name}
                  name={form.name}
                  display_name={form.display_name}
                  required={form.required}
                  _handleChange={handleChange}
                  _default={form.default}
                />
              );
            }
          })}
          {loanForm.sub_text && <SubText>{loanForm.sub_text}</SubText>}
          <SubmitButton type="submit" className="btn get-btn-loan" />
        </Form>
      </div>
    </Fragment>
  );
};

export default LeadGeneration;
