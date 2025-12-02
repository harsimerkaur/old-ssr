import React, { Fragment, useState, useEffect } from 'react';
import styled from 'styled-components';
import { getColor, getInvertedTheme, mediaSizes } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';

function popupShow(e) {
  e.preventDefault();
  if (e.path[0].location.href.includes('questions')) {
    if (
      !window.confirm(
        'Are you sure you want to quit the QUIZ? Your QUIZ will be marked completed if you quit'
      )
    ) {
      window.history.pushState(null, null, document.URL);
    } else if (e.state != null) {
      window.history.back();
    }
  }
}

function getColorDataForOption({ theme, isSelected }) {
  if (isSelected) {
    const fadedBranding = hexToRgb(getColor(theme).base, 0.1);
    return {
      'background-color': fadedBranding,
      border: `1px solid ${fadedBranding}`,
    };
  }
  const { divider } = getColor(theme);
  return {
    'background-color': divider,
    border: `1px solid ${divider}`,
  };
}

function getColorDataForLabel({ theme, isSelected }) {
  if (isSelected) {
    return getColor(theme).base;
  }
  return getColor(theme).text.primary;
}

const QuestionContainer = styled.div`
  padding: 10px 10px 70px;
`;

const QuestionText = styled.p`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.44;
  color: ${({ theme }) => getColor(theme).text.primary};
  padding-left: 10px;
`;

const QuestionImage = styled.img`
  max-height: 450px;
  width: 100%;
  object-fit: contain;
  background-color: ${({ theme }) =>
    hexToRgb(getInvertedTheme(theme).text.primary, 0.68)};
  margin-bottom: 16px;
`;

const OptionsList = styled.ul`
  padding: 0;
`;

const Option = styled.li`
  color: ${({ theme }) => getColor(theme).text.primary};
  display: block;
  position: relative;
  width: 100%;
  border-radius: 4px;
  margin-bottom: 12px;
  padding: 10px;
  ${props => getColorDataForOption(props)}
`;

const RadioInput = styled.input`
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  border: 1px solid #455a64;
  border-radius: 50%;
  outline: none;
  &:active,
  &:checked {
    border: 1px solid ${({ theme }) => getColor(theme).base};
  }
  &::before {
    content: '';
    display: block;
    width: 60%;
    height: 60%;
    margin: 20% auto;
    border-radius: 50%;
  }
  &:checked::before {
    background: ${({ theme }) => getColor(theme).base};
    border: 1px solid ${({ theme }) => getColor(theme).base};
  }
`;

const OptionLabel = styled.label`
  display: inline;
  margin-left: 20px;
  font-size: 16px;
  color: ${props => getColorDataForLabel(props)};
`;

const SubmitAnswerWrapper = styled.div`
  position: inherit;
  margin-top: 80px;
  padding: 10px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: ${({ theme }) => getColor(theme).background.paper};
  }
`;

const SubmitAnswerButton = styled.button`
  border-radius: 4px;
  width: 100%;
  border: 0;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  color: ${({ theme }) => getColor(theme).background.paper};
  height: 50px;
  background-color: ${({ theme }) => getColor(theme).base};
  &:disabled {
    background-color: #b0bec5;
  }
`;

const QuizQuestion = ({ question, calculateTimeForQuizSubmission }) => {
  const [isDisabled, setDisabled] = useState(true);
  const [isAnswerSubmitted, setAnswerSubmitted] = useState(false);
  const [selectedOption, setSelectOption] = useState('');

  useEffect(() => {
    window.onpopstate = popupShow;
    return () => {
      window.onpopstate = function() {};
    };
  }, []);

  function submitQuizQuestion() {
    const optionId = parseInt(selectedOption.split('option_')[1], 10);
    const questionId = question.question_id;
    calculateTimeForQuizSubmission(questionId, optionId);
    setAnswerSubmitted(true);
  }

  function selectOption(option) {
    if (!isAnswerSubmitted) {
      setSelectOption(`option_${option.id}`);
      setDisabled(false);
    }
  }

  return (
    <Fragment>
      <QuestionContainer>
        <QuestionText>{question.question}</QuestionText>
        {question.question_pic && (
          <QuestionImage src={question.question_pic} alt={question.question} />
        )}
        <OptionsList>
          {question.options.map(option => (
            <Option
              key={option.id}
              isSelected={selectedOption === `option_${option.id}`}
              onClick={() => selectOption(option)}
            >
              <RadioInput
                type="radio"
                value={`option_${option.id}`}
                id={`option_${option.id}`}
                checked={selectedOption === `option_${option.id}`}
                onChange={() => {}}
              />
              <OptionLabel
                htmlFor={`option_${option.id}`}
                isSelected={selectedOption === `option_${option.id}`}
              >
                {option.text}
              </OptionLabel>
            </Option>
          ))}
        </OptionsList>
        <SubmitAnswerWrapper>
          <SubmitAnswerButton
            type="button"
            disabled={isDisabled}
            onClick={submitQuizQuestion}
          >
            Next
          </SubmitAnswerButton>
        </SubmitAnswerWrapper>
      </QuestionContainer>
    </Fragment>
  );
};

export default QuizQuestion;
