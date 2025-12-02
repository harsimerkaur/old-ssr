import React from 'react';
import styled from 'styled-components';
import { getColor } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';

function getDisabledStyles({ isClickable }) {
  if (!isClickable) {
    return `
      opacity: 0.5,
      pointer-events: none,
    `;
  }
  return '';
}

const ChipWrapper = styled.div`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  color: ${({ theme }) => getColor(theme).text.primary};
  background-color: ${({ theme }) => hexToRgb(getColor(theme).base, 0.12)};
  white-space: nowrap;
  border-radius: 2px;
  cursor: ${({ isClickable }) => (isClickable ? 'pointer' : 'default')};
  outline: 0;
  border: 0;
  text-decoration: none;
  ${props => getDisabledStyles(props)}
  -webkit-tap-highlight-color: transparent;
`;

const ChipSpan = styled.span`
  display: flex;
  align-items: center;
  padding: 4px 8px;
  user-select: none;
  white-space: nowrap;
  cursor: inherit;
  color: inherit;
`;

const Chip = ({
  avatar = null,
  isClickable = false,
  component: Component = 'div',
  label,
  onClick = () => {},
}) => {
  return (
    <ChipWrapper
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      isClickable={isClickable}
      as={Component}
    >
      {avatar}
      <ChipSpan>{label}</ChipSpan>
    </ChipWrapper>
  );
};

export default Chip;
