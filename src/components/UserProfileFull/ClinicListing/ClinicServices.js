import React, { Fragment } from 'react';

const ClinicServices = ({ services }) => {
  return (
    <Fragment>
      <h3 className="clinic-service">SERVICES</h3>
      {services.map(obj => (
        <div className="clinic-service-name" key={obj.id}>
          {obj.display}
        </div>
      ))}
    </Fragment>
  );
};

export default ClinicServices;
