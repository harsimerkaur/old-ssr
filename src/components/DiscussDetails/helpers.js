import React from 'react';
import { getLocalISOString } from '../../helpers/helperFunctions';
import {
  DESCRIPTION_SLICE_CHARS,
  CUROFY_IMAGE,
} from '../../constants/AppConstants';

export function extractText(text) {
  const b = text.split(' ');
  const c = [];
  let d;
  for (let i = 0; i < b.length; i += 1) {
    c.push(b[i]);
    d = c.join(' ');
    if (d.length >= DESCRIPTION_SLICE_CHARS) {
      return d;
    }
  }
  return d;
}

function getAnswerSchema(ans, discussionURL) {
  return {
    '@type': 'Answer',
    text: ans.text,
    upvoteCount: ans.no_helpful,
    dateCreated: getLocalISOString(ans.answer_commented_on),
    url: `${discussionURL}#${ans.answer_id}`,
    author: {
      '@type': 'Person',
      name: ans.user.fullname,
    },
    commentCount: ans.no_replies,
  };
}

function getConcludedAnswerSchema(answer, discussionURL) {
  if (Object.keys(answer).length === 0 || answer.text.trim().length === 0) {
    return {};
  }
  return {
    acceptedAnswer: getAnswerSchema(answer, discussionURL),
  };
}

function getSuggestedAnswersSchema(answers = [], discussionURL) {
  if (answers.length === 0) {
    return {};
  }
  const validAnswersWithText = answers.filter(
    ans => ans.text.trim().length > 0
  );
  if (validAnswersWithText.length === 0) {
    return {};
  }
  return {
    suggestedAnswer: validAnswersWithText.map(ans =>
      getAnswerSchema(ans, discussionURL)
    ),
  };
}

export function constructQASchema(discussionData, helmetTitle) {
  const nowTimeStamp = new Date().getTime() / 1000;
  const {
    discussion_id: discussionId,
    user,
    full_description: fullDescription = '',
    no_helpful: helpfulCount,
    no_answers: numberOfAnswers,
    answers = [],
    images = [],
    concluded_answer: concludedAnswer = {},
    shared_on: sharedOn = nowTimeStamp,
    updated_on: updatedOn = nowTimeStamp,
  } = discussionData;
  const discussionURL = `https://curofy.com/discussion/${discussionId}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'QAPage',
    image: CUROFY_IMAGE,
    name: helmetTitle,
    description: extractText(fullDescription),
    mainEntity: {
      '@type': 'Question',
      image: images.length > 0 ? images[0].url : CUROFY_IMAGE,
      name: helmetTitle,
      dateCreated: getLocalISOString(sharedOn),
      dateModified: getLocalISOString(updatedOn),
      upvoteCount: helpfulCount,
      text: fullDescription,
      url: discussionURL,
      answerCount: numberOfAnswers,
      author: {
        '@type': 'Person',
        name: user.fullname,
      },
      ...getConcludedAnswerSchema(concludedAnswer, discussionURL),
      ...getSuggestedAnswersSchema(answers, discussionURL),
    },
  };
}

export function getQASchemaJSX(discussionData, helmetTitle) {
  const {
    answers = [],
    full_description: fullDescription = '',
  } = discussionData;
  if (answers.length === 0 || fullDescription.trim().length === 0) {
    return null;
  }
  return (
    <script type="application/ld+json">
      {JSON.stringify(constructQASchema(discussionData, helmetTitle))}
    </script>
  );
}

export function updateStylesAsPerFixedAnswerBoxMobile() {
  let marginBottom = '0px';
  const fixedAnswerBoxSelector = document.querySelector(
    '.mobile-viewport-app .discussion-add-answer-box.answer-field'
  );
  if (fixedAnswerBoxSelector !== null) {
    marginBottom = `${fixedAnswerBoxSelector.scrollHeight}px`;
  }
  const discussionSuggested = document.querySelector('footer');
  if (discussionSuggested !== null) {
    discussionSuggested.style.marginBottom = marginBottom;
  }
}
