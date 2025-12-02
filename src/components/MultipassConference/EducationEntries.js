import React, { useState, useEffect, useRef, forwardRef } from 'react';
import Switcher from '../formFields/Switcher';
import '../../componentcss/educationentries.css';

const EducationEntries = forwardRef((props, ref) => {
  const { isComponentShown } = props;

  const startDate = useFormInput('');
  const endDate = useFormInput('');
  const [currentStudying, setCurrentStudying] = useState(false);

  return (
    <div className="educations-entries-component" ref={ref}>
      <div className="institute">
        Institute*
        <input type="text" required={isComponentShown} name="institute" />
      </div>
      <div className="degree">
        Degree*
        <input type="text" required={isComponentShown} name="degree" />
      </div>
      <div className="education-city">
        City*
        <input type="text" name="city" required={isComponentShown} />
      </div>
      <div className="country">
        Country
        <input type="text" name="country" />
      </div>
      <div className="start-date">
        From*
        <input
          type="date"
          required={isComponentShown}
          name="start_date"
          {...startDate}
          max={endDate.value}
        />
      </div>
      <div className="present-studying">
        <Switcher
          labelText="I am currently studying here."
          inputName="currently_working_here"
          onChangeHandler={() => {
            endDate.onChange({ target: { value: '' } });
            setCurrentStudying(!currentStudying);
          }}
        />
      </div>
      {!currentStudying && (
        <div className="end-date">
          To*
          <input
            type="date"
            name="end_date"
            {...endDate}
            min={startDate.value}
            disabled={currentStudying}
            required={isComponentShown}
          />
        </div>
      )}
    </div>
  );
});

function useFormInput(initialValue) {
  const [value, setValue] = useState(initialValue);

  function handleChange(e) {
    setValue(e.target.value);
  }

  return {
    value,
    onChange: handleChange,
  };
}

export default EducationEntries;
