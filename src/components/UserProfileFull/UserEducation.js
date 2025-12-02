import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserEducation = ({ educations }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(educations);
  const howMuchToShow = isSeeAll
    ? educations.slice(0, MIN_TO_SHOW)
    : educations;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(education => (
        <div className="summary_textDiv2" key={education.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{education.institute}</li>
                </ul>
              </div>
              <div className="h_posDiv">
                <p className="h_pos">{education.degree}</p>
              </div>
              <div className="h_timeDiv">
                {education.start_date && (
                  <p className="h_time">{education.start_date} </p>
                )}
                {education.currently_working_here && (
                  <p className="h_time">&nbsp; - &nbsp;Present </p>
                )}
                {education.end_date && (
                  <p className="h_time">
                    &nbsp; - &nbsp;
                    {education.end_date}
                    &nbsp; |
                  </p>
                )}
                {education.city && (
                  <p className="h_time">
                    &nbsp;
                    {education.city}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
      {isSeeAll && (
        <div role="button" className="user-profile-show-more" onClick={onClick}>
          Show More
        </div>
      )}
    </div>
  );
};

export default UserEducation;
