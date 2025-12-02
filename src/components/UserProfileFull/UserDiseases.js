import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import Chip from '../basics/Chip';
import UserProfileIcon from '../icons/UserProfileIcon';
import { getColor } from '../../styled/variables';
import { routingLinks } from '../../helpers/routing';
import { Mixpanel } from '../../mixpanel';

const DiseasesWrapper = styled.div`
  display: block;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-top: 1px solid ${({ theme }) => getColor(theme).divider};
`;

const Title = styled.h6`
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0;
  padding: 12px 20px;
  font-size: 1rem;
  font-weight: bold;
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
  display: flex;
  align-items: center;
  svg {
    height: 24px;
    width: 24px;
    margin-right: 8px;
  }
`;

const ListWrapper = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  padding: 12px 20px;
  font-size: 0.8125rem;
  li {
    margin: 4px;
    margin-left: 0;
  }
`;

const UserDiseases = ({ userDiseases }) => {
  const {
    extras: { title },
    tags,
  } = userDiseases;

  const tagClicked = tag => {
    if (tag.tag_route) {
      Mixpanel.track('WebDisease', {
        action: 'Topcase',
        screen: 'doctorProfile',
        disease_id: tag.tag_id,
        type: 'doctorProfile',
      });
    }
  };

  const getTagRoute = tagRoute => {
    if (tagRoute) {
      return routingLinks(tagRoute).returnedUrl;
    }
    return '';
  };

  const getTagJSX = eachTag => {
    if (eachTag.tag_route) {
      return (
        <Link
          to={() => getTagRoute(eachTag.tag_route)}
          onClick={() => tagClicked(eachTag)}
        >
          <Chip
            key={eachTag.tag_id}
            label={eachTag.tag_title}
            isClickable={eachTag.tag_route}
            component="li"
          />
        </Link>
      );
    }
    return (
      <Chip
        key={eachTag.tag_id}
        label={eachTag.tag_title}
        isClickable={eachTag.tag_route}
        component="li"
      />
    );
  };

  return (
    <DiseasesWrapper>
      <Title>
        <UserProfileIcon />
        {title}
      </Title>
      <ListWrapper>{tags.map(eachTag => getTagJSX(eachTag))}</ListWrapper>
    </DiseasesWrapper>
  );
};

export default UserDiseases;
