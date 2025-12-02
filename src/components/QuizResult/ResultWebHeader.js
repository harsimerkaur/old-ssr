import React from 'react';
import styled from 'styled-components';
import { getAPIHost } from '../../helpers/helperFunctions';
import { QUIZ_LISTING } from '../../constants/BNCLinks';
import { getColor } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';

const Header = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => getColor(theme).base};
  padding: 8px 16px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
`;

const MiddleEmpty = styled.div`
  flex: 1;
`;

const OpenAppText = styled.h5`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).background.paper};
  margin: 0 16px 0 0;
`;

const LinkButton = styled.a`
  border-radius: 4px;
  font-size: 18px;
  font-weight: 600;
  padding: 4px 12px;
  border: ${({ theme }) => `1px solid ${getColor(theme).background.paper}`};
  color: ${({ theme }) => getColor(theme).background.paper};
`;

const ResultWebHeader = ({ appURL }) => {
  function trackBNC() {
    Mixpanel.track('WebBNC', { type: 'quiz' });
  }

  const urlForSharing = appURL.startsWith(getAPIHost()) ? QUIZ_LISTING : appURL;

  return (
    <Header>
      <MiddleEmpty />
      <OpenAppText>Open in Curofy App</OpenAppText>
      <LinkButton href={urlForSharing} onClick={trackBNC}>
        Continue
      </LinkButton>
    </Header>
  );
};

export default ResultWebHeader;
