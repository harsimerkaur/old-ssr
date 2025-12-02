import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import ArrowRight from '../icons/ArrowRight';
import { getSms } from '../../actions/extras';
import { getColor } from '../../styled/variables';

const Form = styled.form`
  display: flex;
  margin-bottom: 16px;
`;

const InputPhone = styled.input`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 12px 16px;
  margin: 0;
  width: 100%;
  outline: none;
  border: solid 1px #b0bec5;
  border-right: 1px solid rgba(0, 0, 0, 0.08);
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const SubmitButton = styled.button`
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
  background-color: ${({ theme }) => getColor(theme).text.secondary};
  padding: 12px 14px;
  border: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  svg {
    height: 16px;
    width: 16px;
  }
  path {
    stroke-width: 3px;
    stroke: ${({ theme }) => getColor(theme).background.paper};
  }
`;

const HomeSideBarForm = () => {
  const dispatch = useDispatch();

  const [phone, setPhone] = useState('');

  function handlePhoneChange(e) {
    setPhone(e.target.value);
  }

  function submitPhone(e) {
    e.preventDefault();
    dispatch(getSms(phone));
    setPhone('');
  }

  return (
    <Form onSubmit={submitPhone}>
      <InputPhone
        type="text"
        placeholder="Mobile Number"
        name="phone"
        value={phone || '+91'}
        onChange={handlePhoneChange}
      />
      <SubmitButton type="submit">
        <ArrowRight />
      </SubmitButton>
    </Form>
  );
};

export default HomeSideBarForm;
