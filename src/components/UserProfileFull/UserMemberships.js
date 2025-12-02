import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserMemberships = ({ memberships }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(memberships);
  const howMuchToShow = isSeeAll
    ? memberships.slice(0, MIN_TO_SHOW)
    : memberships;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(member => (
        <div className="summary_textDiv2" key={member.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{member.membership}</li>
                </ul>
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

export default UserMemberships;
