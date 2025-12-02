import React from 'react';
import styled from 'styled-components';
import RemoveComponent from './RemoveComponent';

const TagSpan = styled.span`
  border: 1px solid #ddd;
  background: #eee;
  font-size: 12px;
  display: inline-block;
  padding: 5px;
  margin: 0 5px;
  border-radius: 2px;
`;

const Tag = ({ tag, labelField, onTagClicked, onDelete }) => {
  const label = tag[labelField];
  return (
    <TagSpan onClick={onTagClicked}>
      {label}
      <RemoveComponent onClick={onDelete} />
    </TagSpan>
  );
};

export default Tag;
