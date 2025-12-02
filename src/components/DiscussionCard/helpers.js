import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setScrollPosition } from '../../actions/discussion';

export default function useDiscussionPosition() {
  const { scrollPosition } = useSelector(store => store.discussionReducer);
  const dispatch = useDispatch();
  const discussionRef = useRef(null);

  useEffect(() => {
    if (scrollPosition !== -1) {
      const discussionCard = Array.from(
        document.querySelectorAll('.discussion-card-container')
      );

      const matchedDiscussion = discussionCard[scrollPosition];

      if (matchedDiscussion === discussionRef.current) {
        discussionRef.current.scrollIntoView({
          block: 'center',
          inline: 'start',
        });
        discussionRef.current.style.background = '#ddd';
        setTimeout(() => {
          discussionRef.current.style.background = '#fff';
          discussionRef.current.style.transition = 'background 500ms ease-in';
        }, 200);
        dispatch(setScrollPosition(-1));
      }
    }
  }, [scrollPosition]);

  return discussionRef;
}

export function decideBetweenCaseQuestionTitles(
  caseTitle = '',
  questionTitle = ''
) {
  let discussionTitle = '';
  let titleChosen = -1;
  const hasCaseTitle = caseTitle && caseTitle.length > 0;
  const hasQuestionTitle = questionTitle && questionTitle.length > 0;

  if (hasCaseTitle) {
    discussionTitle = caseTitle;
    titleChosen = 0;
  } else if (hasQuestionTitle) {
    discussionTitle = questionTitle;
    titleChosen = 1;
  }
  return {
    discussionTitle,
    hasDiscussionTitle: titleChosen !== -1,
    titleChosen,
  };
}
