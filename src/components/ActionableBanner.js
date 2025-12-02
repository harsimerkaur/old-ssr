import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { routingLinks } from '../helpers/routing';

const BannerWrapper = styled.div`
  background-color: #fff;
  width: 100%;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.12);
  border-radius: 4px;
  margin-bottom: 16px;
  padding: 24px 16px;
  display: flex;
  flex-direction: row;
`;

const BannerLeft = styled.div`
  margin-right: 12px;
`;

const BannerHead = styled.h6`
  margin: 0 0 8px;
  color: #263238;
  font-size: 20px;
  font-weight: 600;
`;

const BannerDescription = styled.p`
  color: #78909c;
  font-size: 14px;
  line-height: 1.4;
  letter-spacing: 0.6px;
  margin-bottom: 16px;
`;

const BannerOutsideLink = styled.a`
  background-color: rgba(0, 155, 134, 0.2);
  padding: 8px 16px;
  color: white;
  border-radius: 18px;
  color: rgba(0, 155, 134, 0.7);
  font-weight: 600;
  font-size: 14px;
  display: inline-block;
  transition: background-color 0.4s ease, color 0.2s ease;
  &:hover {
    color: white;
    font-weight: bold;
    background-color: #009b86;
  }
`;

const BannerButton = styled(Link)`
  background-color: rgba(0, 155, 134, 0.2);
  padding: 8px 16px;
  color: white;
  border-radius: 18px;
  color: rgba(0, 155, 134, 0.7);
  font-weight: 600;
  font-size: 14px;
  display: inline-block;
  transition: background-color 0.4s ease, color 0.2s ease;
  &:hover {
    color: white;
    font-weight: bold;
    background-color: #009b86;
  }
`;

const BannerRight = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  img {
    height: 80px;
    width: 80px;
  }
`;

const ActionableBanner = ({
  message = '',
  buttons = [],
  title = '',
  icon = '',
}) => {
  return (
    <BannerWrapper>
      <BannerLeft>
        <BannerHead>{title}</BannerHead>
        <BannerDescription>{message}</BannerDescription>
        {buttons.map(buttonObject => {
          const { returnedUrl, external } = routingLinks(buttonObject.route);
          if (external) {
            return (
              <BannerOutsideLink
                key={buttonObject.route}
                href={returnedUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {buttonObject.text} &gt;
              </BannerOutsideLink>
            );
          }
          return (
            <BannerButton key={buttonObject.route} to={returnedUrl}>
              {buttonObject.text} &gt;
            </BannerButton>
          );
        })}
      </BannerLeft>
      <BannerRight>
        <img src={icon} alt={title} />
      </BannerRight>
    </BannerWrapper>
  );
};

export default ActionableBanner;
