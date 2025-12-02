import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { Helmet } from 'react-helmet';
import LoginTasksHeader from './LoginTasksHeader';
import ProfileUploadBody from '../ProfileUploadBody';
import { getColor, feedCardBorderRadius } from '../../styled/variables';
import { changeLoginTasksStore } from '../../actions/authentication';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/profilepictask.css';

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
  overflow-x: hidden;
  border-radius: ${feedCardBorderRadius};
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const MobileWrapper = styled.div`
  flex: 1;
  overflow: hidden;
`;

const MobileEmptyArea = styled.div`
  height: 18px;
  margin-top: 50px;
  background-color: ${({ theme }) => getColor(theme).divider};
`;

function mixpanelFunction(actionType) {
  Mixpanel.track('WebProfilePicTaskScreen', { action: actionType });
}

const ProfilePicTask = () => {
  const { profile } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  function changeLoginTasks() {
    dispatch(changeLoginTasksStore(2));
  }

  useEffect(() => {
    if (profile && profile.user && profile.user.image === 'no image') {
      mixpanelFunction('shown');
    } else {
      changeLoginTasks();
      mixpanelFunction('skip');
    }
  }, []);

  function onImageUploadStart() {
    mixpanelFunction('profile_pic_select');
  }

  function uploadImageSuccess() {
    changeLoginTasks();
    mixpanelFunction('profile_pic_uploaded');
  }

  if (profile.user.image !== 'no image') {
    return null;
  }

  const uploadBodyJSX = (
    <div className="profile-pic-task-content">
      <ProfileUploadBody
        onImageUploadStart={onImageUploadStart}
        onImageUploadSuccess={uploadImageSuccess}
      />
    </div>
  );

  return (
    <Wrapper className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
      <Helmet>
        <meta charSet="UTF-8" />
        <title>{`${profile.user.display_name} | Curofy`}</title>
        <meta
          property="og:title"
          content={`${profile.user.display_name} | Curofy`}
        />
      </Helmet>
      <LoginTasksHeader
        onNextClick={() => {
          changeLoginTasks();
          mixpanelFunction('next_click');
        }}
      />
      {isMobileViewport ? (
        <MobileWrapper>
          <MobileEmptyArea />
          {uploadBodyJSX}
        </MobileWrapper>
      ) : (
        uploadBodyJSX
      )}
    </Wrapper>
  );
};

export default ProfilePicTask;
