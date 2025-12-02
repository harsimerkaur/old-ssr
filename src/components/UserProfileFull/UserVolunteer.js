import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserVolunteer = ({ volunteer }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(volunteer);
  const howMuchToShow = isSeeAll ? volunteer.slice(0, MIN_TO_SHOW) : volunteer;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(vol => (
        <div className="summary_textDiv2" key={vol.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{vol.volunteered_as}</li>
                </ul>
              </div>
              <div className="h_posDiv">
                <p className="h_pos">{vol.volunteered_for} </p>
              </div>
              <div className="h_timeDiv">
                <p className="h_time">{vol.start_date}</p>
                <p className="h_time">{vol.end_date}</p>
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

export default UserVolunteer;
