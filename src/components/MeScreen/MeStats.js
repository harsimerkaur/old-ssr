import React from 'react';
import '../../componentcss/mestats.css';

const MeStats = ({ noFollowers, noFollowing, noCases, noAnswers }) => {
  const displayArray = [
    {
      data: noFollowers,
      name: 'Followers',
    },
    {
      data: noFollowing,
      name: 'Following',
    },
    {
      data: noCases,
      name: 'Cases',
    },
    {
      data: noAnswers,
      name: 'Answers',
    },
  ];
  return (
    <div className="me-statistics">
      {displayArray.map(eachStat => (
        <div className="each-stat" key={eachStat.name}>
          <div className="each-stat-data">{eachStat.data}</div>
          <div className="each-stat-name">{eachStat.name}</div>
        </div>
      ))}
    </div>
  );
};

export default MeStats;
