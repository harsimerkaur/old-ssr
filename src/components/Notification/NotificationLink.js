import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import ClockIcon from '../icons/ClockIcon';
import { getColor } from '../../styled/variables';
import { timeConverter } from '../../helpers/helperFunctions';

const NotificationLinkWrapper = styled(Link)`
  display: flex;
  padding: 16px;
  padding-bottom: 0;
  cursor: pointer;
  background-color: ${({ theme }) => getColor(theme).divider};
  &[data-active='true'] {
    background-color: transparent;
  }
`;

export const NotificationLink = props => {
  const { read, ...restProps } = props;
  let isRead = read;
  if (typeof isRead === 'string') {
    isRead = isRead === 'true';
  }
  return <NotificationLinkWrapper {...restProps} data-active={isRead} />;
};

const NotificationImageWrapper = styled.img`
  height: 40px;
  width: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

export const NotificationImage = ({ icon, alternate }) => {
  let url = icon;
  let alt = alternate;
  if (icon === 'no image') {
    url = 'https://media.curofy.com/1e5a6aac1c51fe5dad24eda8cb458d97.jpg';
    alt = 'Curofy small logo';
  }
  return <NotificationImageWrapper src={url} alt={alt} />;
};

export const NotificationData = styled.div`
  flex: 1;
  margin-left: 12px;
`;

export const NotificationHeaderText = styled.p`
  color: ${({ theme }) => getColor(theme).text.primary};
  font-weight: bold;
  margin-bottom: 8px;
`;

export const NotificationSubContainer = styled.div`
  display: flex;
`;

const NotificationSubImageWrapper = styled.img`
  height: 72px;
  width: 72px;
  margin-right: 8px;
  object-fit: cover;
`;

export const NotificationSubImage = ({ icon }) => {
  return (
    <NotificationSubImageWrapper
      src={icon}
      alt={`Curofy notification at ${icon}`}
    />
  );
};

export const NotificationText = styled.div`
  flex: 1;
  font-weight: normal;
  font-style: normal;
  font-stretch: normal;
  line-height: 1.29;
  letter-spacing: normal;
  text-align: left;
  color: #455a64;
  word-break: break-word;
  margin-bottom: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  padding-left: 0;
`;

const NotificationTimerWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin: 4px 0;
  svg {
    height: 10px;
    width: 10px;
    color: ${({ theme }) => getColor(theme).text.secondary};
    g {
      fill: ${({ theme }) => getColor(theme).text.secondary};
    }
  }
`;

const NotificationTime = styled.span`
  margin-left: 4px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-size: 12px;
`;

export const NotificationTimer = ({ unixTimestamp }) => (
  <NotificationTimerWrapper>
    <ClockIcon />
    <NotificationTime>{timeConverter(unixTimestamp)[1]}</NotificationTime>
  </NotificationTimerWrapper>
);
