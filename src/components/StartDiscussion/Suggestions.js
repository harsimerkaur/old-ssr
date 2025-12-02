import React from 'react';
import styled from 'styled-components';

const SuggestionsWrapper = styled.div`
  position: absolute;
  z-index: 2;
`;

const List = styled.ul`
  list-style-type: none;
  box-shadow: 0.05em 0.01em 0.5em rgba(0, 0, 0, 0.2);
  background: white;
  width: 200px;
  padding: 0;
`;

const Item = styled.li`
  border-bottom: 1px solid #ddd;
  padding: 5px 10px;
  margin: 0;
  cursor: pointer;
  background-color: ${({ isActive }) => (isActive ? '#b7cfe0' : 'transparent')};
  mark {
    text-decoration: underline;
    background: none;
    font-weight: 600;
    color: #000;
  }
`;

const Suggestions = ({
  suggestions,
  labelField,
  query,
  handleClick,
  selectedIndex,
  handleHover,
  isFocused,
}) => {
  function markIt(input) {
    const escapedRegex = query.trim().replace(/[-\\^$*+?.()|[\]{}]/g, '\\$&');
    const { [labelField]: labelValue } = input;
    return {
      __html: labelValue.replace(RegExp(escapedRegex, 'gi'), x => {
        return `<mark>${x}</mark>`;
      }),
    };
  }

  function renderSuggestion(item) {
    return <span dangerouslySetInnerHTML={markIt(item)} />;
  }

  const canShowSuggestion = query.length > 2 && isFocused;

  if (!canShowSuggestion) {
    return null;
  }

  return (
    <SuggestionsWrapper>
      <List>
        {suggestions.map((item, i) => (
          <Item
            key={item.name}
            isActive={i === selectedIndex}
            onMouseDown={() => handleClick(i)}
            onMouseOver={() => handleHover(i)}
          >
            {renderSuggestion(item)}
          </Item>
        ))}
      </List>
    </SuggestionsWrapper>
  );
};

export default Suggestions;
