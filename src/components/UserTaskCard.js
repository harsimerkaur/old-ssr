import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import styled, { css } from 'styled-components';
import CheckMarkFilled from './icons/CheckMarkFilled';
import CheckMarkBordered from './icons/CheckMarkBordered';
import ChevronRight from './icons/ChevronRight';
import ProfileUploadBody from './ProfileUploadBody';
import Modal, { useModal } from './helpers/Modal';
import { getUserTaskDetail } from '../actions/discussion';
import { toggleStartDiscussion } from '../actions/extras';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { getColor } from '../styled/variables';
import { Mixpanel } from '../mixpanel';

function getColorStyles({ theme, status }) {
  const currentTheme = getColor(theme);
  let color;
  switch (status) {
    case 'completed':
      color = 'rgba(120, 144, 156, 0.52)';
      break;
    case 'focussed':
      color = currentTheme.base;
      break;
    default:
      color = currentTheme.text.secondary;
  }
  return `
    color: ${color};
    font-weight: ${status === 'focussed' ? 600 : 300};
    cursor: ${status === 'completed' ? 'default' : 'pointer'};
  `;
}

const Wrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).text.primary};
  padding: 16px 12px;
  margin-bottom: 16px;
`;

const TopWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0 8px;
  margin-bottom: 16px;
`;

const TopText = styled.p`
  margin-bottom: 4px;
  font-size: 20px;
  color: #ffd65d;
  letter-spacing: 0.1px;
`;

const FriendsText = styled.p`
  margin-bottom: 0;
  font-size: 14px;
  color: ${({ theme }) => getColor(theme).background.paper};
  letter-spacing: 0.07px;
`;

const TopDataWrapper = styled.div`
  flex: 1;
  img {
    width: 100%;
  }
`;

const AllTasks = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-radius: 2px;
  padding: 12px 12px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
`;

const EachTask = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const sharedCheckStyles = css`
  margin-right: 12px;
  height: 24px;
  width: 24px;
`;

const Filled = styled(CheckMarkFilled)`
  ${sharedCheckStyles};
`;

const Bordered = styled(CheckMarkBordered)`
  ${sharedCheckStyles};
`;

const TaskText = styled.p`
  flex: 1;
  margin: 0 8px 0 0;
  font-size: 16px;
  letter-spacing: 0.08px;
  ${props => getColorStyles(props)};
`;

const Right = styled(ChevronRight)`
  fill: ${({ theme }) => getColor(theme).base};
`;

const PopupHeader = styled.div`
  flex: 1;
  color: ${({ theme }) => getColor(theme).text.primary};
  font-weight: 600;
  font-size: 22px;
  margin: 0;
`;

const AnswerPopupDescription = styled.h2`
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-size: 16px;
  margin: 0;
`;

const UserTaskCard = () => {
  const { userTaskDetail = {} } = useSelector(store => store.discussionReducer);
  const dispatch = useDispatch();
  const isMobileViewport = useIsMobile();

  const [profilePopup, toggleProfilePopup] = useModal();
  const [answerPopup, toggleAnswerPopup] = useModal();

  useEffect(() => {
    dispatch(getUserTaskDetail());
    Mixpanel.track('WebTaskCard', {
      action: 'shown',
    });
  }, []);

  function handleClick(e, task) {
    if (task.state === 'COMPLETED') {
      e.stopPropagation();
      return;
    }
    e.preventDefault();
    if (e.target.innerText === 'Post a Case') {
      if (isMobileViewport) {
        dispatch(push('/postscreen'));
      } else {
        dispatch(toggleStartDiscussion(true));
      }
      Mixpanel.track('WebTaskCard', {
        action: 'click',
        type: 'Post a Case',
      });
    } else if (e.target.innerText === 'Add Profile Picture') {
      toggleProfilePopup();
      Mixpanel.track('WebTaskCard', {
        action: 'click',
        type: 'Add Profile Picture',
      });
    } else if (e.target.innerText === 'Answer a Case') {
      toggleAnswerPopup();
      Mixpanel.track('WebTaskCard', {
        action: 'click',
        type: 'Answer a Case',
      });
    } else if (e.target.innerText.includes('Follow 10 doctors')) {
      dispatch(push('/college-friends'));
      Mixpanel.track('WebTaskCard', {
        action: 'click',
        type: 'Follow 10 doctors',
      });
    }
  }

  function fileUploadSuccess() {
    profilePopup.hide();
  }

  if (Object.keys(userTaskDetail).length === 0) {
    return null;
  }

  return (
    <Wrapper>
      <TopWrapper>
        <TopDataWrapper>
          <TopText>{userTaskDetail.title}</TopText>
          <FriendsText>{userTaskDetail.subtitle}</FriendsText>
        </TopDataWrapper>
        <TopDataWrapper>
          <img
            src="https://media.curofy.com/b012d002a66c4cbd3535e3874e5e00b2.jpg"
            alt="Curofy Hospital Background in Task Card"
          />
        </TopDataWrapper>
      </TopWrapper>
      <AllTasks>
        {userTaskDetail.tasks.map(task => (
          <EachTask key={task.title} onClick={e => handleClick(e, task)}>
            {task.state === 'COMPLETED' ? <Filled /> : <Bordered />}
            <TaskText status={task.state.toLowerCase()}>{task.title}</TaskText>
            {task.state === 'FOCUSSED' && <Right />}
          </EachTask>
        ))}
      </AllTasks>

      <Modal {...profilePopup} headerJSX={<PopupHeader />}>
        <ProfileUploadBody onImageUploadSuccess={fileUploadSuccess} />
      </Modal>

      <Modal
        {...answerPopup}
        headerJSX={<PopupHeader>Answer a Case</PopupHeader>}
      >
        <AnswerPopupDescription>
          Start answering the cases to help doctor community!
        </AnswerPopupDescription>
      </Modal>
    </Wrapper>
  );
};

export default UserTaskCard;
