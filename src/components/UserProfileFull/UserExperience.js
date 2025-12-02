import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserExperience = ({ experiences }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(experiences);
  const howMuchToShow = isSeeAll
    ? experiences.slice(0, MIN_TO_SHOW)
    : experiences;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(experience => (
        <div className="summary_textDiv2" key={experience.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{experience.hospital}</li>
                </ul>
              </div>
              <div className="h_posDiv">
                <p className="h_pos">{experience.post}</p>
              </div>
              <div className="h_timeDiv">
                <p className="h_time">{experience.start_date} </p>
                {experience.currently_working_here ? (
                  <p className="h_time">&nbsp; - &nbsp;Present </p>
                ) : (
                  <p className="h_time">
                    &nbsp; - &nbsp;
                    {experience.end_date}
                    &nbsp; | &nbsp;
                    {experience.city}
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

export default UserExperience;
