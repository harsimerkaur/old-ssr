import React, { Fragment, useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled, { css } from 'styled-components';
import { getColor, airBnbColor } from '../../styled/variables';
import { submitCMECode } from '../../actions/quiz';

const EnterCodeHead = styled.h3`
  font-size: 22px;
  font-weight: bold;
  margin: 0 0 20px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const CodeInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: ${({ theme }) => `1px solid ${getColor(theme).divider}`};
  color: ${airBnbColor};
  border-radius: 4px;
  line-height: 1.5;
  letter-spacing: 0.1px;
  outline: none;
`;

const SmallMessage = styled.p`
  margin: 8px 0 0;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).red};
`;

const buttonStyles = css`
  width: 100%;
  color: ${({ theme }) => getColor(theme).background.paper};
  background-color: ${({ theme }) => getColor(theme).base};
  text-align: center;
  font-weight: 600;
  outline: none;
  text-transform: uppercase;
  border: 0;
  padding: 12px 0;
  margin: 20px 0 8px;
`;

const LoadingButton = styled.button`
  ${buttonStyles};
`;

const SubmitButton = styled.input`
  ${buttonStyles};
`;

const QuizCMEPopup = ({ quizId }) => {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const dispatch = useDispatch();

  const { cmeCodeMsg } = useSelector(store => store.quizReducer);

  useEffect(() => {
    if (cmeCodeMsg.length > 0) {
      setMessage(cmeCodeMsg);
    }
  }, [cmeCodeMsg]);

  function handleCodeChange(e) {
    setValue(e.currentTarget.value);
    setLoading(false);
    setMessage('');
  }

  function handleCodeSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);
    dispatch(submitCMECode(value, quizId));
  }

  return (
    <Fragment>
      <EnterCodeHead>Enter your CME code</EnterCodeHead>
      <form onSubmit={handleCodeSubmit}>
        <CodeInput
          type="text"
          placeholder="CME Code"
          value={value}
          onChange={handleCodeChange}
          required
        />
        {message && <SmallMessage>{message}</SmallMessage>}
        {loading && !message ? (
          <LoadingButton disabled>Loading</LoadingButton>
        ) : (
          <SubmitButton type="submit" />
        )}
      </form>
    </Fragment>
  );
};

export default QuizCMEPopup;
