import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import FollowIcon from '../icons/FollowIcon';
import UnFollowIcon from '../icons/UnFollowIcon';
import ExportIcon from '../icons/ExportIcon';
import { getColor } from '../../styled/variables';
import {
  followUserExtrasList,
  unfollowUserExtrasList,
} from '../../actions/extras';

function getStylesAsPerTheme({ theme }) {
  const { background, base, red } = getColor(theme);
  return `
    background-color: ${background.paper};
    border: 1px solid ${red};
    color: ${red};
    svg, svg:hover {
      stroke: ${base};
    }
  `;
}

const Wrapper = styled.div`
  margin: 0 8px;
`;

const Button = styled.button`
  font-size: 12px;
  padding: 8px 12px;
  outline: none;
  text-decoration: none;
  transition: all 1s linear;
  display: flex;
  svg {
    height: 28px;
    width: 28px;
  }
  ${props => getStylesAsPerTheme(props)}
`;

const ShareButton = styled(Button)`
  border: 0;
  font-weight: bold;
  padding: 4px 8px;
`;

const UserDetailsFollowShare = ({
  viewedUsername,
  isFollowing,
  shareInfo = {},
  displayName,
  userTitle = '',
}) => {
  const { OtpVerified, profile } = useSelector(
    store => store.authenticationReducer
  );
  const dispatch = useDispatch();

  let shareText = `${displayName}`;
  if (userTitle.length > 0) {
    shareText += `, ${userTitle} on Curofy`;
  }

  function follow() {
    dispatch(followUserExtrasList({ uname: viewedUsername }, 'basicdetails'));
  }

  function unFollow() {
    dispatch(
      unfollowUserExtrasList(
        { username1: profile.user.username, username2: viewedUsername },
        'basicdetails'
      )
    );
  }

  function shareProfile() {
    const shareData = {
      title: document.title,
      text: `${shareText} - Book appointment, Discuss medical cases`,
      url: shareInfo.general,
    };
    navigator
      .share(shareData)
      .then(() => {})
      .catch(() => {});
  }

  function getShareLinkWhatsapp() {
    const whatsappText = `${shareText} - *Book appointment, Discuss medical cases*\n${shareInfo.general}`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(
      whatsappText
    )}`;
  }

  const showFollowUnfollow =
    OtpVerified && profile.user.username !== viewedUsername;

  if (showFollowUnfollow) {
    return (
      <Wrapper>
        {isFollowing ? (
          <UnFollowIcon className="visible-xs" onClick={unFollow} />
        ) : (
          <FollowIcon className="visible-xs" onClick={follow} />
        )}

        {isFollowing ? (
          <Button type="button" onClick={unFollow} className="hidden-xs">
            Following &nbsp;
            <i className="fa fa-check" aria-hidden="true" />
          </Button>
        ) : (
          <Button type="button" onClick={follow} className="hidden-xs">
            Follow
          </Button>
        )}
      </Wrapper>
    );
  }
  if (Object.keys(shareInfo).length > 0) {
    return (
      <Wrapper>
        {typeof navigator !== 'undefined' && 'share' in navigator ? (
          <ShareButton type="button" onClick={shareProfile}>
            <ExportIcon />
          </ShareButton>
        ) : (
          <ShareButton as="a" href={getShareLinkWhatsapp()} target="_blank">
            <ExportIcon />
          </ShareButton>
        )}
      </Wrapper>
    );
  }
  return null;
};

export default UserDetailsFollowShare;
