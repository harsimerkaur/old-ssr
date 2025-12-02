import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserCmes = ({ cmes }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(cmes);
  const howMuchToShow = isSeeAll ? cmes.slice(0, MIN_TO_SHOW) : cmes;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(cme => (
        <div className="summary_textDiv2" key={cme.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{cme.title}</li>
                </ul>
              </div>
              <div className="h_cmeDiv">
                <p
                  className="h_time"
                  style={{ marginBottom: '0', paddingLeft: '50px' }}
                >
                  {cme.attended_where}
                </p>
                <p className="h_time" style={{ paddingLeft: '50px' }}>
                  {cme.attended_when}
                </p>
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

export default UserCmes;
