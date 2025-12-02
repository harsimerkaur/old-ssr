import React, { forwardRef } from 'react';
import '../../componentcss/educationlist.css';

const EducationList = forwardRef((props, ref) => {
  return (
    <div className="educations-list-component" ref={ref}>
      <fieldset className="education-radios">
        {props.educations.map((eachOne, index) => (
          <div className="user-education" key={eachOne.id}>
            <input
              type="radio"
              id={eachOne.id}
              name="education-radio"
              defaultChecked={index === 0}
            />
            <label htmlFor={eachOne.id}>
              <p className="education-institue">{eachOne.institute}</p>
              <p className="education-degree">{eachOne.degree}</p>
              <div className="education-time-location">
                <span className="education-time">
                  {eachOne.start_date} -{' '}
                  {eachOne.currently_working_here
                    ? 'Present'
                    : eachOne.end_date}
                </span>{' '}
                |{' '}
                <span className="education-location">
                  {eachOne.city}, {eachOne.country}
                </span>
              </div>
            </label>
          </div>
        ))}
      </fieldset>
    </div>
  );
});

export default EducationList;
