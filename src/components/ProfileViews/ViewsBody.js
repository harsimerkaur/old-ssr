import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import ViewsHeader from './ViewsHeader';
import AppViewers from './AppViewers';
import WebViewers from './WebViewers';
import { bncTracking } from './helpers';
import { getColor } from '../../styled/variables';
import { PROFILE_VIEWS_BNC } from '../../constants/BNCLinks';

const UpperWrapper = styled.div`
  &[data-viewed='false'] {
    opacity: 0.2;
    filter: blur(3px);
  }
`;

const FooterWrapper = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  z-index: 2;
  box-shadow: 0 -2px 4px 0 rgba(0, 0, 0, 0.1);
  padding: 16px 20px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
`;

const FooterMainText = styled.p`
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 8px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const FooterSubText = styled.p`
  font-size: 14px;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 12px;
`;

const FooterButton = styled(Link)`
  border-radius: 2px;
  background-color: ${({ theme }) => getColor(theme).base};
  padding: 12px;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).background.paper};
  border: 0;
  display: block;
  &:active,
  &:focus {
    color: ${({ theme }) => getColor(theme).background.paper};
    font-weight: bold;
  }
`;

const ViewsBody = ({ viewsList }) => {
  const { profile } = useSelector(store => store.authenticationReducer);
  const { alternate_username: alternateUsername } = profile.user;
  const { title1: webCount, title2: appCount, list: viewers } = viewsList;
  const isUpdateFooter = viewers.length < 3;
  return (
    <Fragment>
      <UpperWrapper data-role="AppViews" data-viewed="true">
        <ViewsHeader
          webCount={webCount}
          alternateUsername={alternateUsername}
        />
        <AppViewers appCount={appCount} viewers={viewers} />
      </UpperWrapper>
      <WebViewers webCount={webCount} alternateUsername={alternateUsername} />
      <FooterWrapper className="hidden-lg">
        <FooterMainText>
          {isUpdateFooter
            ? 'Want to Increase Profile Views?'
            : 'View the complete list on Curofy App.'}
        </FooterMainText>
        {isUpdateFooter && (
          <FooterSubText>
            Update your profile on Curofy App and
            <br />
            increase your visibility in the community
          </FooterSubText>
        )}
        <FooterButton to={PROFILE_VIEWS_BNC} onClick={bncTracking}>
          {isUpdateFooter ? 'Update your profile!' : 'Open Curofy App'}
        </FooterButton>
      </FooterWrapper>
    </Fragment>
  );
};

export default ViewsBody;
