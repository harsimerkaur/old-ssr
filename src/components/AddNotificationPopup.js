import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { CSSTransition } from 'react-transition-group';
import styled from 'styled-components';
import { requestPermission } from '../actions/notification';
import { getColor, mediaSizes } from '../styled/variables';
import { Mixpanel } from '../mixpanel';
import '../componentcss/addnotifpopup.css';

const Card = styled.div`
  display: block;
  margin: 0 auto;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: 0 14px 40px 0 rgba(0, 0, 0, 0.16);
  padding: 20px 24px 16px;
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
  width: 35%;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: auto;
  }
`;

const Wrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  z-index: 99999;
  &.box-enter ${Card} {
    transform: translateY(-100%);
  }
  &.box-enter-done ${Card} {
    transform: translateY(0);
    transition: transform 500ms cubic-bezier(0.645, 0.045, 0.355, 1);
  }
  &.box-exit ${Card} {
    transform: translateY(0);
  }
  &.box-exit-active ${Card} {
    transform: translateY(-100%);
    transition: transform 150ms cubic-bezier(0.645, 0.045, 0.355, 1);
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 22px;
`;

const Img = styled.img`
  height: 60px;
  width: 60px;
`;

const AddText = styled.p`
  font-size: 16px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const AddSubText = styled.p`
  font-size: 13px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 0;
`;

const Buttons = styled.div`
  display: flex;
  justify-content: space-between;
`;

const EachButton = styled.button`
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  line-height: 36px;
  letter-spacing: normal;
  text-align: center;
  padding: 4px 0;
  flex: 0.46;
  border: 0;
  outline: 0;
`;

const YesButton = styled(EachButton)`
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: 2px 2px 9px rgba(53, 60, 59, 0.4);
`;

const NoButton = styled(EachButton)`
  background-color: ${({ theme }) => getColor(theme).divider};
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const AddNotificationPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (
      false &&
      typeof Notification !== 'undefined' &&
      typeof window !== 'undefined'
    ) {
      if (Notification.permission === 'default') {
        if (window.sessionStorage.getItem('hidePopup') === null) {
          setShowPopup(true);
          Mixpanel.track('WebNotificationPopUp', {
            action: 'shown',
          });
        }
      }
    }
  }, []);

  function promptNotification(permissionFlag) {
    if (permissionFlag) {
      Mixpanel.track('WebNotificationPopUp', {
        action: 'click',
        button_click: 'allowed',
      });
      dispatch(requestPermission());
    } else if (!permissionFlag) {
      Mixpanel.track('WebNotificationPopUp', {
        action: 'click',
        button_click: 'not_allowed',
      });
    }
    window.sessionStorage.setItem('hidePopup', true);
    setShowPopup(false);
  }

  return (
    <CSSTransition
      in={showPopup}
      timeout={{ enter: 500, exit: 150 }}
      classNames="box"
      unmountOnExit
    >
      <Wrapper>
        <Card>
          <Header>
            <div className="images_notifications">
              <Img
                src="https://media.curofy.com/66611926056637351961335cda43b99a.jpg"
                alt="Allow notifications on Curofy"
              />
            </div>
            <div>
              <AddText>Want to stay updated with Curofy?</AddText>
              <AddSubText>
                Be the first to access latest cases, news and a lot more, by
                allowing desktop notifications.
              </AddSubText>
            </div>
          </Header>
          <Buttons>
            <NoButton type="button" onClick={() => promptNotification(false)}>
              NO THANKS
            </NoButton>
            <YesButton type="button" onClick={() => promptNotification(true)}>
              ALLOW
            </YesButton>
          </Buttons>
        </Card>
      </Wrapper>
    </CSSTransition>
  );
};

export default AddNotificationPopup;
