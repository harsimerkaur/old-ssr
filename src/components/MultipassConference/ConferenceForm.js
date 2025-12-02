import React, { useState, useEffect, Fragment, useRef } from 'react';
import EducationList from './EducationList';
import EducationEntries from './EducationEntries';
import Dropdown from '../icons/Dropdown';

const ConferenceForm = ({
  handleAccessCodeSumbmit,
  educations,
  codeValue,
  handleAccessCodeChange,
  getButtonToRender,
}) => {
  const educationTypes = educations.length > 0 ? 2 : 1;

  const [openedType, setOpenedType] = useState(1);
  const setRef = useRef(null);
  const addRef = useRef(null);

  function handleDropdownClick(dropType) {
    if (openedType === dropType) {
      setOpenedType(educationTypes + 1 - openedType);
    } else {
      setOpenedType(dropType);
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    let dataToSend = {};
    if (openedType === educationTypes - 1) {
      dataToSend = {
        educationId: setRef.current.querySelector(
          'input[name="education-radio"]:checked'
        ).id,
      };
    } else {
      [...addRef.current.querySelectorAll('input')].forEach(x => {
        dataToSend = {
          ...dataToSend,
          [x.name]: x.value,
        };
      });
      dataToSend = {
        ...dataToSend,
        currently_working_here: addRef.current.querySelector(
          'input[name="currently_working_here"]'
        ).checked,
      };
    }
    handleAccessCodeSumbmit(dataToSend);
  }

  return (
    <form onSubmit={handleFormSubmit} autoComplete="off">
      {educationTypes > 1 && (
        <div
          className={`select-education ${openedType === educationTypes - 1}`}
        >
          <div
            className="select-education-header"
            onClick={() => handleDropdownClick(educationTypes - 1)}
          >
            Select Education
            <Dropdown onClick={() => handleDropdownClick(educationTypes - 1)} />
          </div>
          <EducationList
            educations={educations}
            key={openedType}
            ref={setRef}
          />
        </div>
      )}

      <div className={`add-education ${openedType === educationTypes}`}>
        <div
          className="add-education-header"
          onClick={() => handleDropdownClick(educationTypes)}
        >
          Add Education
          <Dropdown onClick={() => handleDropdownClick(educationTypes)} />
        </div>
        <EducationEntries
          key={openedType}
          ref={addRef}
          isComponentShown={openedType === 2}
        />
      </div>

      <div className="access-code-input">
        <p className="access-code-input-header">Enter your unique password</p>
        <input
          type="text"
          value={codeValue}
          onChange={handleAccessCodeChange}
          required
        />
      </div>
      {getButtonToRender()}
    </form>
  );
};

function useHeaderClick() {}

export default ConferenceForm;
