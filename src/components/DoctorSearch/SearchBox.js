import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import styled from 'styled-components';
import MaterialSearchIcon from '../icons/MaterialSearchIcon';
import { brandingGreenColor, airBnbColor } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';
import { device } from '../../styled/media';

const Form = styled.form`
  margin: 16px 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  position: relative;
  font-size: 20px;
  font-weight: bold;
  border-radius: 4px;
  background-color: #fff;
  border-width: 1px;
  border-color: #dee2e6;
  border-style: solid;
  padding: 4px 12px;
  box-shadow: none;
  transition: box-shadow 300ms ease-in-out, border-color 300ms ease-in-out;
  &:focus-within,
  &:hover {
    box-shadow: 2px 2px 10px 0px ${hexToRgb(brandingGreenColor, 0.1)};
    border-color: ${brandingGreenColor};
  }
  ${device.mediumViewport} {
    margin-right: 4px;
    margin-left: 4px;
    font-size: 16px;
  }
`;

const InputBox = styled.input`
  padding: 0;
  flex: 1;
  -webkit-appearance: none;
  letter-spacing: 0;
  line-height: normal;
  border: 0;
  outline: 0;
  color: ${airBnbColor};
  background: none;
  font-size: inherit;
  font-weight: normal;
  &::-webkit-input-placeholder {
    color: inherit;
    opacity: ${({ theme }) => (theme.name === 'light' ? 0.42 : 0.5)};
  }
`;

const Button = styled.button`
  flex: 0 0 auto;
  padding: 8px;
  user-select: none;
  border-radius: 50%;
  display: flex;
  border: 0;
  outline: 0;
  background-color: transparent;
  transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1);
  &:enabled:hover {
    background-color: rgba(0, 0, 0, 0.08);
  }
  &:disabled svg {
    fill: rgba(0, 0, 0, 0.14);
    transition: fill 150ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  ${device.mediumViewport} {
    padding: 8px 4px;
  }
`;

const SearchBox = ({ defaultValue = '', isButtonDisabled = false }) => {
  const [doctorInput, setInput] = useState(defaultValue);
  const dispatch = useDispatch();

  function handleInputChange(e) {
    setInput(e.target.value);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    dispatch(
      push({
        pathname: '/doctor_search',
        search: `?query=${doctorInput.split(' ').join('-')}`,
        state: { source: 'doctors-search-input' },
      })
    );
  }

  return (
    <Form onSubmit={handleFormSubmit}>
      <InputBox
        type="search"
        placeholder="Search Doctors in India"
        value={doctorInput}
        onChange={handleInputChange}
        autoFocus
      />
      <Button
        type="submit"
        aria-label="search"
        tabIndex="0"
        disabled={
          isButtonDisabled ||
          defaultValue === doctorInput.trim() ||
          doctorInput.trim().length === 0
        }
      >
        <MaterialSearchIcon />
      </Button>
    </Form>
  );
};

export default SearchBox;
