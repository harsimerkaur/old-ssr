import React, { Fragment } from 'react';
import styled from 'styled-components';
import FeedbackBody from './FeedbackBody';
import Dropdown from '../icons/Dropdown';
import useFormThanks from './helpers';
import { getColor } from '../../styled/variables';

const HeaderTextWrapper = styled.div`
  padding: 0 16px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  cursor: pointer;
  border: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const HeaderText = styled.h6`
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).text.primary};
  user-select: none;
`;

const UpperIcon = styled(Dropdown)`
  transform: rotate(180deg);
`;

const ThanksWrapper = styled.div`
  padding: 16px;
  background: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  border: 1px solid #e6e6e6;
`;

const ThanksText = styled(HeaderText)`
  margin: 0;
`;

const Feedback = () => {
  const [showFullForm, showThanks, openFormHandler] = useFormThanks();

  return (
    <Fragment>
      <HeaderTextWrapper role="presentation" onClick={openFormHandler}>
        <HeaderText>Give Feedback</HeaderText>
        {showFullForm ? <UpperIcon /> : <Dropdown />}
      </HeaderTextWrapper>

      {showFullForm && <FeedbackBody />}

      {showThanks && (
        <ThanksWrapper>
          <ThanksText>Thanks for the Feedback</ThanksText>
        </ThanksWrapper>
      )}
    </Fragment>
  );
};

export default Feedback;
