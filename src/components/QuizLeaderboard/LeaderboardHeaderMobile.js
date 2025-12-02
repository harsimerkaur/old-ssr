import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import Modal, { useModal } from '../helpers/Modal';
import BackArrow from '../icons/BackArrow';
import InfoOutlined from '../icons/InfoOutlined';
import { getColor, mediaSizes } from '../../styled/variables';

const HeaderWrapper = styled.div`
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  padding: 16px 24px;
  font-size: 18px;
  font-weight: 600;
  box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.24), 0 0 4px 0 rgba(0, 0, 0, 0.12);
  position: fixed;
  top: 0;
  z-index: 4;
  left: 0;
  right: 0;
  display: none;
  align-items: center;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    display: flex;
  }
`;

const MobileLink = styled(Link)`
  display: flex;
`;

const HeadingText = styled.p`
  flex: 1;
  font-size: 18px;
  color: ${({ theme }) => getColor(theme).background.paper};
  font-weight: 600;
  margin-bottom: 0;
  margin-left: 24px;
`;

const InfoHeader = styled.div`
  flex: 1;
`;

const InfoContent = styled.p`
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-bottom: 24px;
  font-weight: 600;
  font-size: 16px;
`;

const InfoFooter = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  margin-bottom: 8px;
`;

const InfoButton = styled.button`
  font-size: 16px;
  font-weight: 600;
  border: 0;
  color: ${({ theme }) => getColor(theme).base};
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 0;
`;

const LeaderboardHeaderMobile = () => {
  const [infoPopup, toggleInfoPopup] = useModal();

  return (
    <Fragment>
      <HeaderWrapper>
        <MobileLink to="/quiz">
          <BackArrow />
        </MobileLink>
        <HeadingText>Top Performers</HeadingText>
        <InfoOutlined onClick={toggleInfoPopup} />
      </HeaderWrapper>
      <Modal
        {...infoPopup}
        options={{ closeButton: false }}
        headerJSX={<InfoHeader />}
      >
        <Fragment>
          <InfoContent>
            Ranking is based upon number of correct answers and time taken to
            complete the quiz.
          </InfoContent>
          <InfoFooter>
            <InfoButton type="button" onClick={toggleInfoPopup}>
              OK, GOT IT
            </InfoButton>
          </InfoFooter>
        </Fragment>
      </Modal>
    </Fragment>
  );
};

export default LeaderboardHeaderMobile;
