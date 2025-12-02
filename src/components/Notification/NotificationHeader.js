import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import LeftArrowIcon from '../icons/LeftArrowIcon';
import { getColor } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';
import { goBackHistory } from '../../actions/extras';

const NotificationTitle = styled.p`
  padding: 12px 16px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 12px;
  font-weight: bold;
  margin-bottom: 0;
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
`;

const NotificationHeaderWrapper = styled.header`
  padding: 12px 16px;
  background-color: ${({ theme }) => getColor(theme).base};
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  &::after {
    content: '';
    flex: 1;
  }
`;

const NotificationButtonWrapper = styled.div`
  flex: 0.4;
`;

const NotificationBackButton = styled.button`
  outline: 0;
  border: 0;
  background: inherit;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const NotificationIcon = styled(LeftArrowIcon)`
  height: 28px;
  width: 18px;
  fill: ${({ theme }) => getColor(theme).background.paper};
  &:hover {
    fill: ${({ theme }) => hexToRgb(getColor(theme).background.paper, 0.85)};
  }
`;

const NotificationHeaderText = styled.p`
  flex: 1;
  color: ${({ theme }) => getColor(theme).background.paper};
  margin-bottom: 0;
  font-size: 20px;
  font-weight: bold;
`;

function NotificationHeader({ asDropdown }) {
  const dispatch = useDispatch();

  if (asDropdown) {
    return <NotificationTitle>Notifications</NotificationTitle>;
  }

  return (
    <NotificationHeaderWrapper>
      <NotificationButtonWrapper>
        <NotificationBackButton onClick={() => dispatch(goBackHistory())}>
          <NotificationIcon className="fa fa-arrow-left back" />
        </NotificationBackButton>
      </NotificationButtonWrapper>
      <NotificationHeaderText>Notifications</NotificationHeaderText>
    </NotificationHeaderWrapper>
  );
}

export default NotificationHeader;
