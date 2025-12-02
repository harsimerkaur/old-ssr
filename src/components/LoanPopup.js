import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Loadable from 'react-loadable';
import styled from 'styled-components';
import LoaderPlaceholder from './PopulateDiscussion/LoaderPlaceholder';
import { getLoanForm, submitLoanFormAction } from '../actions/extras';
import { getColor } from '../styled/variables';
import '../componentcss/discussioncard-login.css';
import { fixPage } from '../helpers/helperFunctions';
import GenericFormField from './GenericFormField';

const LoaderWrapper = styled.div`
  width: 30vw;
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

const LoanPopup = ({ formToShow = '', toggleModal }) => {
  const { loanForm } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    dispatch(getLoanForm(formToShow, toggleModal));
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
    dispatch(
      submitLoanFormAction(
        {
          ...formData,
          form: formToShow,
        },
        toggleModal
      )
    );
  }

  if (loanForm.fields.length === 0) {
    return (
      <LoaderWrapper>
        <LoaderPlaceholder />
      </LoaderWrapper>
    );
  }

  return (
    <Form onSubmit={submitLoanForm}>
      {loanForm.fields.map(formData => (
        <GenericFormField
          key={formData.display_name}
          form={formData}
          _handleChange={handleChange}
        />
      ))}
      {loanForm.sub_text && <SubText>{loanForm.sub_text}</SubText>}
      <SubmitButton type="submit" className="btn get-btn-loan" />
    </Form>
  );
};

export default LoanPopup;
