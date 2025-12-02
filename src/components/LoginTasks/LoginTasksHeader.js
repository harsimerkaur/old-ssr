import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import ArrowRight from '../icons/ArrowRight';
import { getColor } from '../../styled/variables';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import '../../componentcss/logintasksheader.css';

const Arrow = styled(ArrowRight)`
  height: 16px;
  width: 16px;
  margin-left: 4px;
  path {
    fill: ${({ theme }) => getColor(theme).text.primary};
  }
`;

const DesktopHeader = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const DesktopNext = styled.button`
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  padding: 8px 12px;
  border: 0;
  outline: 0;
  display: flex;
  align-items: center;
  ${Arrow} path {
    fill: ${({ theme }) => getColor(theme).background.paper};
    opacity: 0.7;
  }
`;

const MobileHeader = styled.div`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  z-index: 2;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  box-shadow: ${({ theme }) => getColor(theme).feedCardBoxShadow};
`;

const Logo = styled.img`
  height: 22px;
  width: auto;
  object-fit: contain;
`;

const MobileButton = styled.button`
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border: 0;
  outline: 0;
`;

const LoginTasksHeader = ({ onNextClick = () => {} }) => {
  const isMobileViewport = useIsMobile();

  if (isMobileViewport) {
    return (
      <MobileHeader>
        <div className="login-task-header-padded">
          <Link to="/home">
            <Logo
              src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
              alt="Curofy Dark Logo Login Task"
            />
          </Link>
        </div>
        <MobileButton
          type="button"
          className="login-task-header-padded"
          onClick={onNextClick}
        >
          NEXT <Arrow />
        </MobileButton>
      </MobileHeader>
    );
  }

  return (
    <DesktopHeader>
      <DesktopNext onClick={onNextClick}>
        NEXT <Arrow />
      </DesktopNext>
    </DesktopHeader>
  );
};

export default LoginTasksHeader;
