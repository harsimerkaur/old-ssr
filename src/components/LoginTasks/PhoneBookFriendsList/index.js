import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import PeopleImages from './PeopleImages';
import PhoneBookDescription from './PhoneBookDescription';
import LoginTasksHeader from '../LoginTasksHeader';
import NewsLoader from '../../NewsLoader';
import FriendsBody from './FriendsBody';
import {
  fetchPhoneBookList,
  changeLoginTasksStore,
} from '../../../actions/authentication';
import { useIsMobile } from '../../../actions/VerifyMobileAction';
import {
  getColor,
  mediaSizes,
  feedCardBorderRadius,
} from '../../../styled/variables';
import { Mixpanel } from '../../../mixpanel';
import '../../../componentcss/phonebookfriendslist.css';

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
  overflow-x: hidden;
  border-radius: ${feedCardBorderRadius};
  padding-bottom: 0;
`;

const CenterContent = styled.div`
  @media only screen and (max-width: ${mediaSizes.medium}) {
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

const FriendsHeader = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 2;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  margin-bottom: ${({ isLoading }) => (isLoading ? '24px' : 0)};
  @media only screen and (max-width: ${mediaSizes.medium}) {
    position: fixed;
    left: 0;
    right: 0;
    margin-bottom: 0;
    box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
  }
`;

const PeopleImagesStyled = styled(PeopleImages)`
  margin-bottom: 20px;
`;

function useCalculateMargins() {
  const isMobileViewport = useIsMobile();

  useEffect(() => {
    const phoneBookListNode = document.querySelector('.phonebook-friends-body');

    if (phoneBookListNode !== null) {
      const friendsHeader = document.querySelector('.phonebook-friends-header');
      const calculation =
        friendsHeader.getBoundingClientRect().height +
        friendsHeader.getBoundingClientRect().top -
        5;
      phoneBookListNode.style.marginTop = isMobileViewport
        ? `${calculation}px`
        : '0';
    }
  });
}

const PhoneBookFriendsList = ({ location }) => {
  const { phoneBookList } = useSelector(store => store.loginTasksReducer);
  const [isListLoading, setIsListLoading] = useState(
    phoneBookList.length === 0
  );
  const dispatch = useDispatch();

  useCalculateMargins();

  const { state: routeState = { fromLogin: false } } = location;
  function mixpanelFunction(actionType) {
    const source = routeState.fromLogin ? 'login' : 'direct';
    Mixpanel.track('WebPhonebookScreen', {
      action: actionType,
      source,
    });
  }

  function changeLoginTasks() {
    dispatch(changeLoginTasksStore(0));
  }

  useEffect(() => {
    if (phoneBookList.length === 0 && routeState.fromLogin) {
      changeLoginTasks();
    } else {
      setIsListLoading(false);
    }
  }, [phoneBookList.length]);

  useEffect(() => {
    mixpanelFunction('shown');
    if (phoneBookList.length === 0) {
      if (routeState.fromLogin) {
        changeLoginTasks();
        mixpanelFunction('skip');
      } else {
        setIsListLoading(true);
        dispatch(fetchPhoneBookList());
      }
    }
  }, []);

  return (
    <Wrapper className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
      <Helmet>
        <meta charSet="UTF-8" />
        <title>Meet your Friends Onboard | Curofy</title>
        <meta
          property="og:title"
          content="Meet your Friends Onboard | Curofy"
        />
      </Helmet>
      <LoginTasksHeader
        onNextClick={() => {
          changeLoginTasks();
          mixpanelFunction('next_click');
        }}
      />
      <FriendsHeader
        className="phonebook-friends-header"
        isLoading={isListLoading}
      >
        <PeopleImagesStyled />
        <PhoneBookDescription />
      </FriendsHeader>
      {isListLoading ? (
        <CenterContent>
          <NewsLoader />
        </CenterContent>
      ) : (
        <FriendsBody mixpanelFunction={mixpanelFunction} />
      )}
    </Wrapper>
  );
};

export default PhoneBookFriendsList;
