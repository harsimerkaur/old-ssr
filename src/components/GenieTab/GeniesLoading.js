import React from 'react';

const GeniesLoading = () => (
  <div>
    {[...Array(5).keys()].map(x => (
      <div className="genie-placeholder" key={x}>
        <div className="genie-animated-background" />
        <div className="genie-animated-background" />
      </div>
    ))}
  </div>
);

export default GeniesLoading;
