import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { requestPermission } from '../actions/notification';
import { getColor, mediaSizes } from '../styled/variables';
import { Mixpanel } from '../mixpanel';

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  margin-top: 12px;
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  padding: 0 16px 16px;
`;

const CoverImage = styled.div`
  background-image: url(https://media.curofy.com/732a1ba201e6ad584f8c0b48cd056ff4.jpg);
  background-color: ${({ theme }) => getColor(theme).divider};
  background-repeat: no-repeat;
  background-size: contain;
  height: 250px;
  margin-bottom: 24px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    height: 100px;
    background-size: cover;
  }
`;

const AddText = styled.p`
  font-size: 16px;
  font-weight: bold;
  color: ${({ theme }) => getColor(theme).text.primary};
  text-align: center;
`;

const AddSubText = styled.p`
  font-size: 13px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  text-align: center;
  margin-bottom: 24px;
`;

const Button = styled.button`
  border: 0;
  outline: 0;
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  width: 100%;
  font-size: 16px;
  font-weight: 600;
  border-radius: 4px;
  text-align: center;
  padding: 12px 0;
`;

const AddNotificationCard = () => {
  const [showPopup, setShowPopup] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (typeof Notification !== 'undefined' && typeof window !== 'undefined') {
      if (Notification.permission === 'default') {
        setShowPopup(true);
      }
    }
  }, []);

  function promptNotification() {
    Mixpanel.track('WebNotificationCard', {
      action: 'click',
    });
    dispatch(requestPermission());
    setShowPopup(false);
  }

  if (showPopup === false) {
    return null;
  }

  return (
    <Wrapper>
      <CoverImage />
      <AddText>Want to stay updated with Curofy?</AddText>
      <AddSubText>
        Be the first to access latest cases, news and a lot more, by allowing
        desktop notifications.
      </AddSubText>
      <Button type="button" onClick={promptNotification}>
        Allow Notification
      </Button>
    </Wrapper>
  );
};

export default AddNotificationCard;
