import React from 'react';
import { useConnectionsSeeAll } from './helpers';

const MIN_TO_SHOW = 2;

const UserLanguages = ({ languages }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(languages);
  const howMuchToShow = isSeeAll ? languages.slice(0, MIN_TO_SHOW) : languages;
  return (
    <div className="summary_textDiv1 clearfix">
      {howMuchToShow.map(lang => (
        <div className="summary_textDiv2" key={lang.id}>
          <div className="recommendation">
            <div className="experience_details">
              <div className="h_expDiv">
                <ul>
                  <li className="h_exp_v2">{lang.name}</li>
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

export default UserLanguages;
