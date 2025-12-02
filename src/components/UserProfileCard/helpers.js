import { useEffect } from 'react';

export function useUpdateStylesForFixedButton() {
  useEffect(() => {
    let marginBottom = '0px';
    const fixedButtonSelector = document.querySelector('.banner-links');
    if (fixedButtonSelector !== null) {
      marginBottom = `${fixedButtonSelector.scrollHeight}px`;
    }
    const discussionSuggested = document.querySelector('footer');
    if (discussionSuggested !== null) {
      discussionSuggested.style.marginBottom = marginBottom;
    }
  });
}

export const abc = () => 'abc';
