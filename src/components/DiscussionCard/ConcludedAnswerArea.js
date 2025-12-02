import React from 'react';
import AnswerComponentUserSection from './AnswerComponentUserSection';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const ConcludedAnswerArea = ({
  isSingleDiscussion,
  titleText,
  concludedAnswer,
}) => {
  const isMobileViewport = useIsMobile();
  const sliceValue = isMobileViewport ? 120 : 240;
  const { text } = concludedAnswer;
  const slicedText =
    text.length > sliceValue ? `${text.slice(0, sliceValue)}...` : text;
  const concludedAnswerToShow = {
    ...concludedAnswer,
    text: isSingleDiscussion ? text : slicedText,
  };
  return (
    <section
      className={`concluded-answer-section concluded-${
        isSingleDiscussion ? 'details' : 'feed'
      }-page`}
    >
      <div className="concluded-answer-title">{titleText}</div>
      <AnswerComponentUserSection {...concludedAnswerToShow} />
    </section>
  );
};

export default ConcludedAnswerArea;
