import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { getCurofyFriends } from '../actions/extras';
import { getColor } from '../styled/variables';

const Friends = styled.div`
  display: flex;
  align-items: center;
`;

const FriendImage = styled.img`
  height: 32px;
  width: 32px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => getColor(theme).divider};
  margin-left: ${({ isFirstImage }) => (isFirstImage ? '0' : '-16px')};
`;

const Para = styled.p`
  font-size: 11px;
  color: #616061;
  line-height: 1.27;
  margin: 0;
  margin-left: 8px;
`;

const Span = styled.span`
  font-weight: 600;
`;

function printUsers(userValues) {
  const comma = userValues.length > 1 ? ',' : '';
  return userValues.map((user, index) => {
    const separator = index === userValues.length - 1 ? '' : comma;
    return `${user.fullname}${separator} `;
  });
}

const CurofyFriends = () => {
  const { curofyFriends } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCurofyFriends());
  }, []);

  if (curofyFriends && curofyFriends.user_values.length === 0) {
    return null;
  }

  return (
    <Friends>
      {curofyFriends &&
        curofyFriends.user_values.map((user, index) => (
          <FriendImage
            key={user.alternate_user}
            src={
              user.profile_pic.web === '' || user.profile_pic.web === 'no image'
                ? 'https://static.curofy.com/web/images/profile.jpg'
                : user.profile_pic.web
            }
            alt={user.fullname}
            isFirstImage={index === 0}
          />
        ))}
      <Para>
        <Span>
          {curofyFriends && printUsers(curofyFriends.user_values)}&{' '}
          {curofyFriends && curofyFriends.count}
        </Span>{' '}
        more of your friends are already using Curofy
      </Para>
    </Friends>
  );
};

export default CurofyFriends;
