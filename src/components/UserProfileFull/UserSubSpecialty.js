import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserSubSpecialty = ({ specialities }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(specialities);
  const howMuchToShow = isSeeAll
    ? specialities.slice(0, MIN_TO_SHOW)
    : specialities;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(specialty => (
        <div className="recommendation" key={specialty}>
          <div className="experience_details">
            <div className="h_expDiv">
              <ul>
                <li className="h_exp_v2">{specialty}</li>
              </ul>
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

export default UserSubSpecialty;
