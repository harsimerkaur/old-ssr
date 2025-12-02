import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import Tag from './Tag';
import Suggestions from './Suggestions';

const TagsWrapper = styled.div`
  position: relative;
`;

const TagInputWrapper = styled.div`
  display: inline-block;
  width: 200px;
  border-radius: 2px;
`;

const InputText = styled.input`
  height: 26px;
  margin: 0;
  font-size: 12px;
  width: 100%;
  border: 1px solid #eee;
  padding: 0 4px;
  &:focus {
    border: 1px solid #eee;
    outline: none;
  }
`;

const TagInput = ({
  tags,
  handleDelete,
  handleInputChange,
  suggestions: propSuggestions,
  labelField = 'name',
  handleAddition,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState([]);
  const [isFocused, setIsFocussed] = useState(false);

  const textInput = useRef(null);

  function resetAndFocusInput() {
    setQuery('');
    textInput.current.value = '';
    textInput.current.focus();
  }

  useEffect(() => {
    function getQueryIndex(queryToSearch, item) {
      return item[labelField]
        .toLowerCase()
        .indexOf(queryToSearch.toLowerCase());
    }
    const exactSuggestions = propSuggestions.filter(item => {
      return getQueryIndex(query, item) === 0;
    });
    const partialSuggestions = propSuggestions.filter(item => {
      return getQueryIndex(query, item) > 0;
    });

    const filteredSuggestions = exactSuggestions.concat(partialSuggestions);

    setSuggestions(filteredSuggestions);
  }, [query]);

  function handleTagClickFunction(e, index) {
    handleInputChange(index, e);
  }

  function handleDeleteFunction(e, index) {
    handleDelete(index, e);
  }

  function handleChange(e) {
    setQuery(e.target.value.trim());
  }

  function addTag(tag) {
    if (!tag.id || !tag[labelField]) {
      return;
    }
    const existingKeys = tags.map(a => a.id.toLowerCase());
    // Return if tag has been already added
    if (existingKeys.indexOf(tag.id.toLowerCase()) >= 0) {
      return;
    }

    handleAddition(tag);

    resetAndFocusInput();
    setSelectedIndex(-1);
  }

  function handleSuggestionClick(i) {
    addTag(suggestions[i]);
  }

  function handleSuggestionHover(i) {
    setSelectedIndex(i);
  }

  function handleFocus() {
    setIsFocussed(true);
  }

  function handleBlur() {
    setIsFocussed(false);
  }

  return (
    <TagsWrapper>
      {tags.map((tag, index) => (
        <Tag
          key={tag.id}
          tag={tag}
          onTagClicked={e => handleTagClickFunction(e, index)}
          onDelete={e => handleDeleteFunction(e, index)}
          labelField={labelField}
        />
      ))}
      <TagInputWrapper>
        <InputText
          type="text"
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          ref={textInput}
        />
        <Suggestions
          suggestions={suggestions}
          labelField={labelField}
          query={query}
          handleClick={handleSuggestionClick}
          selectedIndex={selectedIndex}
          handleHover={handleSuggestionHover}
          isFocused={isFocused}
        />
      </TagInputWrapper>
    </TagsWrapper>
  );
};

export default TagInput;
