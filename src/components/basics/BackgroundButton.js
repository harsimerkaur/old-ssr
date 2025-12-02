import React from 'react';
import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';
import { getColor } from '../../styled/variables';

const sharedStyles = css`
  outline: 0;
  border: 0;
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  text-align: center;
  &:hover {
    color: ${({ theme }) => getColor(theme).background.paper};
  }
`;

const LinkedButton = styled(Link)`
  ${sharedStyles};
`;

const StyledButton = styled.button`
  ${sharedStyles};
`;

const BackgroundButton = ({
  type = 'button',
  asLink = false,
  children,
  ...props
}) => {
  if (asLink) {
    return <LinkedButton {...props}>{children}</LinkedButton>;
  }
  return (
    <StyledButton type={type} {...props}>
      {children}
    </StyledButton>
  );
};

export default BackgroundButton;
