import React from 'react';
import Experience from '../icons/Experience';
import Education from '../icons/Education';
import '../../stylesheets/userhistorysection.scss';

const UserHistorySection = ({ experience = [], education = [] }) => {
  return (
    <div className="user-history-section">
      {experience.length > 0 && (
        <div className="user-history-section-experience">
          <Experience />
          <div className="user-history-section-experience-name">
            <p>{experience[0].hospital}</p>
            <p>{experience[0].post}</p>
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="user-history-section-education">
          <Education />
          <div className="user-history-section-education-name">
            <p>{education[0].institute}</p>
            <p>{education[0].degree}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserHistorySection;
