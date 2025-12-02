import React from 'react';
import styled from 'styled-components';
import FbF from '../icons/FbF';
import { getColor } from '../../styled/variables';

const StyledButton = styled.button`
  outline: 0;
  border: 0;
  background-color: #4468b0;
  border-radius: 4px;
  padding: 12px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${({ theme }) => getColor(theme).background.paper};
  &:hover {
    color: ${({ theme }) => getColor(theme).background.paper};
  }
`;

const FIcon = styled(FbF)`
  height: 16px;
  width: 16px;
  margin-right: 12px;
  fill: ${({ theme }) => getColor(theme).background.paper};
`;

const FbButton = ({ type = 'button', children, withIcon = true, ...props }) => (
  <StyledButton type={type} {...props}>
    {withIcon && <FIcon />}
    {children}
  </StyledButton>
);

export default FbButton;
