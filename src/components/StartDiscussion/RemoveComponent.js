import React from 'react';
import styled from 'styled-components';

const CrossButton = styled.button`
  color: #aaa;
  margin-left: 5px;
  cursor: pointer;
  background-color: transparent;
  border: 0;
  outline: none;
  padding: 0;
`;

const crossStr = String.fromCharCode(215);

const RemoveComponent = ({ onClick }) => {
  return (
    <CrossButton type="button" onClick={onClick}>
      {crossStr}
    </CrossButton>
  );
};

export default RemoveComponent;
