import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSpecialtyType } from '../../actions/authentication';

function getStateValue(specialtyType, doctorType) {
  if (specialtyType === null || doctorType === null) {
    return ['', '', ''];
  }
  return [
    specialtyType.name,
    doctorType.sub_list.tags,
    doctorType.sub_list.tags,
  ];
}

const SpecialtySelector = ({ specialty, isDisabled }) => {
  const { specialtyType, doctorType } = useSelector(
    store => store.authenticationReducer
  );
  const dispatch = useDispatch();

  const stateValues = getStateValue(specialtyType, doctorType);

  const isMounted = useRef(null);
  const nameInput = useRef(null);

  const [list, setList] = useState(stateValues[0]);
  const [updatedList, setUpdatedList] = useState(stateValues[1]);
  const [specialtyList, setSpecialtyList] = useState(stateValues[2]);
  const [specialtyListVisible, setSpecialtyListVisible] = useState(false);
  const [updatedListEmpty, setUpdatedListEmpty] = useState(false);

  function selectSpecialty(item) {
    setList(item.name);
    dispatch(setSpecialtyType(item));
  }

  function hide() {
    setSpecialtyListVisible(false);
    document.removeEventListener('click', hide);
  }

  function show() {
    setSpecialtyListVisible(true);
    document.addEventListener('click', hide);
  }

  function inputValueChange(event) {
    const inputValue = event.target.value;
    setList(inputValue);
    const updatedListvar = [];
    specialtyList.forEach(item => {
      const splitString = item.name.split(/[\s,]+/);
      for (const value of splitString) {
        if (value.length >= inputValue.length) {
          const sliceValue = value.slice(0, inputValue.length);
          if (sliceValue.toLowerCase() === inputValue.toLowerCase()) {
            updatedListvar.push(item);
          }
        }
      }
    });

    if (updatedListvar.length === 0) {
      setUpdatedListEmpty(true);
    } else {
      setUpdatedList(updatedListvar);
      setUpdatedListEmpty(false);
    }
  }

  function handleClick() {
    if (list.length > 0) {
      setList('');
      setUpdatedList(specialtyList);
    }
  }

  useEffect(() => {
    if (isMounted.current) {
      setSpecialtyListVisible(true);
      setList('');
      setSpecialtyList(specialty.sub_list.tags);
      setUpdatedList(specialty.sub_list.tags);
      nameInput.current.focus();
    }
    isMounted.current = true;
    document.addEventListener('click', hide);
    setUpdatedListEmpty(false);
  }, [specialty.id]);

  function renderListItems() {
    if (!updatedListEmpty) {
      if (
        updatedList !== '' &&
        updatedList &&
        Object.keys(updatedList).length > 0
      ) {
        return updatedList.map(tag => (
          <div
            className="tag-container"
            onClick={() => selectSpecialty(tag)}
            key={tag.id}
            role="button"
          >
            <div className="tag-name">{tag.name}</div>
          </div>
        ));
      }
    } else {
      return (
        <div className="tag-container">
          <div className="tag-name">No specialty found</div>
        </div>
      );
    }
  }

  const available = `${specialtyListVisible ? ' show' : ''}`;
  const availableClicked = `${specialtyListVisible ? ' clicked' : ''}`;
  return (
    <div
      className={`dropdown-container ${available} ${
        updatedList !== '' ? 'opacity_show' : 'opacity_hide'
      }`}
    >
      <div
        className={`dropdown-display ${availableClicked}`}
        onClick={show}
        role="button"
      >
        <div
          style={{ border: 'none' }}
          className="ui dropdown selection custom-select input-container"
        >
          <input
            ref={nameInput}
            disabled={isDisabled}
            style={{
              paddingBottom: 0,
              border: '1px solid #ebebeb',
              borderRadius: '4px',
            }}
            className="default-text"
            type="text"
            id="search-list"
            name="search"
            placeholder="Search Specialty"
            onChange={inputValueChange}
            value={list}
            onFocus={handleClick}
            autoComplete="off"
          />
        </div>
      </div>
      {updatedList !== '' && (
        <div className="dropdown-list">
          <div
            className={updatedListEmpty ? 'no-specialty-found-box' : ''}
            style={{
              boxShadow:
                '0 19px 38px rgba(0, 0, 0, 0.22), 0 15px 12px rgba(0, 0, 0, 0.06)',
            }}
          >
            {renderListItems()}
          </div>
        </div>
      )}
    </div>
  );
};

export default SpecialtySelector;
