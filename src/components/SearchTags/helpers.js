import { useEffect, useRef } from 'react';

export function useOutsideClick(dispatch, closeSearch, isSearchOpen) {
  const componentRef = useRef(null);
  function handleClickOutside(e) {
    if (!componentRef.current.contains(e.target) && isSearchOpen) {
      dispatch({ type: 'EMPTY_STORE' });
      closeSearch('outside-click');
    }
  }
  useEffect(() => {
    document.addEventListener('click', handleClickOutside, true);
    return () => {
      document.removeEventListener('click', handleClickOutside, true);
    };
  });
  return componentRef;
}

export function scrollPanelInitial() {
  const searchPanel = document.querySelector('.search-results-panel');
  if (searchPanel !== null) {
    if ('scrollTo' in HTMLElement.prototype) {
      searchPanel.scrollTo(0, 0);
    } else {
      searchPanel.scrollTop = 0;
    }
  }
}
