import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserAccomplishment = ({ accomplishments }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(accomplishments);
  const howMuchToShow = isSeeAll
    ? accomplishments.slice(0, MIN_TO_SHOW)
    : accomplishments;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(accomp => (
        <div className="summary_textDiv2" key={accomp.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{accomp.accomplishment}</li>
                </ul>
              </div>
              <div className="h_posDiv">
                <p className="h_pos">{accomp.description}</p>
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

export default UserAccomplishment;
