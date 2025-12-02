import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { whiteColor, brandingGreenColor } from '../../styled/variables';

function getStylesForButton(buttonStyle) {
  if (buttonStyle === 'bordered') {
    return `
      border: 2px solid ${brandingGreenColor};
      background: ${whiteColor};
      color: ${brandingGreenColor};
      &:hover {
        color: ${brandingGreenColor};
        font-weight: bold;
      }
    `;
  }

  if (buttonStyle === 'background') {
    return `
      border: 2px solid transparent;
      background: ${brandingGreenColor};
      color: ${whiteColor};
      &:hover {
        color: ${whiteColor};
      }
    `;
  }
  return '';
}

const BaseLink = styled(Link)`
  font-size: 14px;
  font-weight: bold;
  border-radius: 4px;
  padding: 8px 12px;
  outline: none;
  display: flex;
  justify-content: center;
  align-items: center;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  &:hover {
    font-weight: bold;
  }
`;

const BorderedLink = styled(BaseLink)`
  ${() => getStylesForButton('bordered')}
`;

const BackgroundLink = styled(BaseLink)`
  ${() => getStylesForButton('background')}
`;

const LinkedButton = props => {
  const { children, to, buttonStyle, ...restProps } = props;

  let Tag = BaseLink;
  if (buttonStyle === 'bordered') {
    Tag = BorderedLink;
  }
  if (buttonStyle === 'background') {
    Tag = BackgroundLink;
  }

  return (
    <Tag to={to} {...restProps}>
      {children}
    </Tag>
  );
};

export default LinkedButton;
