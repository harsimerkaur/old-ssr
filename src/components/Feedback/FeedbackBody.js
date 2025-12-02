import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { giveFeedback } from '../../actions/extras';
import { getColor, airBnbColor } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';

const FeedbackForm = styled.form`
  padding: 16px;
  background: ${({ theme }) => getColor(theme).background.paper};
  box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  border: 1px solid #e6e6e6;
`;

const TextArea = styled.textarea`
  font-size: 14px;
  line-height: 20px;
  color: ${airBnbColor};
  padding: 12px;
  margin-bottom: 8px;
  width: 100%;
  border-radius: 4px;
  border: 1px solid #efefef;
  word-spacing: normal;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  white-space: pre-wrap;
  overflow-wrap: break-word;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => getColor(theme).base};
  }
  &::-webkit-input-placeholder {
    color: ${({ theme }) => getColor(theme).text.secondary};
  }
`;

const Button = styled.button`
  font-size: 14px;
  font-weight: bold;
  border-radius: 4px;
  width: 100%;
  padding: 12px;
  outline: none;
  display: flex;
  justify-content: center;
  align-items: center;
  letter-spacing: 0.6px;
  border: 1.5px solid ${({ theme }) => getColor(theme).base};
  background: ${({ theme }) => getColor(theme).background.paper};
  color: ${({ theme }) => getColor(theme).base};
  transition-property: border-color, color;
  transition-duration: 0.2s;
  transition-timing-function: ease-out;
  &:hover {
    font-weight: bold;
    color: ${({ theme }) => getColor(theme).base};
    font-weight: bold;
  }
  &:disabled {
    border-color: ${({ theme }) => hexToRgb(getColor(theme).base, 0.4)};
    color: ${({ theme }) => hexToRgb(getColor(theme).base, 0.4)};
  }
`;

const FeedbackBody = () => {
  const [comments, setComments] = useState('');
  const dispatch = useDispatch();

  function submitFeedback(event) {
    event.preventDefault();
    dispatch(
      giveFeedback({
        comments,
        flag: true,
      })
    );
    setComments('');
  }

  function handleCommentChange(event) {
    setComments(event.target.value);
  }

  return (
    <FeedbackForm onSubmit={submitFeedback}>
      <TextArea
        placeholder="Share feedback details"
        onChange={handleCommentChange}
        rows={6}
        value={comments}
      />
      <Button type="submit" disabled={comments.trim().length === 0}>
        Submit Feedback
      </Button>
    </FeedbackForm>
  );
};

export default FeedbackBody;
