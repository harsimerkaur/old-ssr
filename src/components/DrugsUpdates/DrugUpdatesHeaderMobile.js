import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import BackArrow from '../icons/BackArrow';
import { goBackHistory } from '../../actions/extras';
import { getColor, mediaSizes } from '../../styled/variables';

const HeaderWrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  padding: 16px 12px;
  position: fixed;
  top: 0;
  z-index: 4;
  left: 0;
  right: 0;
  display: none;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    display: flex;
  }
`;

const ArrowWrapper = styled.div`
  padding: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const MobileLink = styled.a`
  padding: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const BackArrowIcon = styled(BackArrow)`
  path {
    fill: ${({ theme }) => getColor(theme).text.primary};
  }
`;

const DrugUpdatesHeaderMobile = () => {
  const dispatch = useDispatch();
  const { feedOpenedFromWeb } = useSelector(store => store.discussionReducer);

  return (
    <HeaderWrapper>
      {feedOpenedFromWeb ? (
        <ArrowWrapper onClick={() => dispatch(goBackHistory())}>
          <BackArrowIcon />
        </ArrowWrapper>
      ) : (
        <MobileLink href="route://close">
          <BackArrowIcon />
        </MobileLink>
      )}
    </HeaderWrapper>
  );
};

export default DrugUpdatesHeaderMobile;
