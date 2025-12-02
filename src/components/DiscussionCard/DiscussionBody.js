import React, { useState, Fragment } from 'react';
import { parseText } from '../../helpers/helperFunctions';
import {
  DESCRIPTION_SLICE_CHARS,
  DISCUSSION_FEED_TYPE,
} from '../../constants/AppConstants';
import { decideBetweenCaseQuestionTitles } from './helpers';

const DiscussionBody = ({
  caseTitle = '',
  questionTitle = '',
  fullDescription = '',
  canShowFullText = false,
  isEdited = false,
  isMediaPresent = false,
  discussionType = DISCUSSION_FEED_TYPE.DISCUSSIONS,
}) => {
  const SLICE_VALUE = isMediaPresent ? 120 : 240;
  // If we can't show full text and length of description is more than slicing value
  const [showExpandedText, setShowExpandedText] = useState(
    fullDescription.length > SLICE_VALUE && !canShowFullText
  );
  const textToShow = showExpandedText
    ? `${fullDescription.slice(0, SLICE_VALUE)}...`
    : fullDescription;

  const {
    discussionTitle,
    hasDiscussionTitle,
  } = decideBetweenCaseQuestionTitles(caseTitle, questionTitle);

  function toggleExpandedText(e) {
    if (e.target.className === 'see-more-text') {
      e.stopPropagation();
      e.preventDefault();
      setShowExpandedText(false);
    }
  }

  function getExpandedText() {
    if (showExpandedText) {
      return `<span class="see-more-text">See More</span>`;
    }
    return '';
  }

  function getBodyForDescription() {
    const descriptionProps = {
      className: 'case-details-complete',
      dangerouslySetInnerHTML: {
        __html: parseText(textToShow) + getExpandedText(),
      },
      onClick: toggleExpandedText,
    };
    if (hasDiscussionTitle) {
      return <p {...descriptionProps} />;
    }
    if (fullDescription.length < DESCRIPTION_SLICE_CHARS) {
      return <h1 {...descriptionProps} />;
    }
    return <p {...descriptionProps} />;
  }

  function getDiscussionTitle() {
    if (hasDiscussionTitle) {
      if (discussionType !== DISCUSSION_FEED_TYPE.DISEASE_PAGE) {
        return <h1 className="discussion-title">{discussionTitle}</h1>;
      }
      return <h3 className="discussion-title">{discussionTitle}</h3>;
    }
  }

  return (
    <Fragment>
      {getDiscussionTitle()}
      <div className="discussion-case-text-section">
        {getBodyForDescription()}
        {isEdited && (
          <div className="discussion-edited-signifier">&#40;Edited&#41;</div>
        )}
      </div>
    </Fragment>
  );
};

export default DiscussionBody;
