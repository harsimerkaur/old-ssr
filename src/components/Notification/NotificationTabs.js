import React, { useRef, useEffect } from 'react';
import styled from 'styled-components';
import { getColor, getInvertedTheme } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';

function getColorForTab(props) {
  const { theme, asDropdown } = props;
  const palette = asDropdown ? getColor(theme) : getInvertedTheme(theme);
  const { primary } = palette.text;
  const opacity = props['aria-selected'] ? 1 : 0.6;
  return hexToRgb(primary, opacity);
}

const NotificationTabWrapper = styled.div`
  position: relative;
  width: 100%;
  background-color: ${({ theme }) => getColor(theme).base};
  &[data-dropdown='true'] {
    background-color: ${({ theme }) => getColor(theme).background.paper};
  }
  overflow: hidden;
`;

const NotificationTabList = styled.div`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
`;

const NotificationTab = styled.button`
  padding: 12px 0 16px;
  flex-grow: 1;
  max-width: none;
  flex-basis: 0;
  flex-shrink: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 0.84rem;
  font-weight: bold;
  background-color: inherit;
  border: 0;
  white-space: normal;
  outline: 0;
  color: ${props => getColorForTab(props)};
`;

const NotificationSwiper = styled.span`
  position: absolute;
  bottom: 0;
  height: 2px;
  transition: left 300ms cubic-bezier(0.4, 0, 0.2, 1);
  background-color: ${({ theme }) => getColor(theme).background.paper};
  ${NotificationTabWrapper}[data-dropdown='true'] & {
    background-color: ${({ theme }) => getColor(theme).text.primary};
  }
`;

const NotificationTabs = ({
  notificationTabs = [],
  activeTabName = '',
  switchNotificationTab = () => {},
  asDropdown,
}) => {
  const listRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const listWidth = listRef.current.clientWidth;
    const eachTabLengthWidth = listWidth / listRef.current.children.length;
    const selectedIndex = [...listRef.current.children].findIndex(
      el => el.getAttribute('aria-selected') === 'true'
    );
    swiperRef.current.style.left = `${eachTabLengthWidth * selectedIndex}px`;
    swiperRef.current.style.width = `${eachTabLengthWidth}px`;
  }, [activeTabName]);

  return (
    <NotificationTabWrapper data-dropdown={asDropdown}>
      <NotificationTabList role="tablist" ref={listRef}>
        {notificationTabs.map(tab => {
          const { name } = tab;
          return (
            <NotificationTab
              type="button"
              key={name}
              onClick={() => switchNotificationTab(tab)}
              aria-selected={name === activeTabName}
              tabIndex={0}
              role="tab"
              asDropdown={asDropdown}
            >
              {name}
            </NotificationTab>
          );
        })}
      </NotificationTabList>
      <NotificationSwiper ref={swiperRef} />
    </NotificationTabWrapper>
  );
};

export default NotificationTabs;
