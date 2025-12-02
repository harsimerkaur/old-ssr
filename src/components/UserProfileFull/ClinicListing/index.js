import React, { Fragment } from 'react';
import ClinicDetails from './ClinicDetails';
import ClinicGallery from './ClinicGallery';
import ClinicServices from './ClinicServices';

const ClinicListing = ({ practice_locations: practiceLocations }) => {
  const returnDetails = obj => {
    return (
      <div className="padding-20 clearfix" key={obj.id}>
        <ClinicDetails {...obj} />
        {obj.hasOwnProperty('photos') && (
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding ">
            <ClinicGallery {...obj} />
          </div>
        )}

        {obj.hasOwnProperty('services') && <ClinicServices {...obj} />}
      </div>
    );
  };
  return (
    <Fragment>{practiceLocations.map(obj => returnDetails(obj))}</Fragment>
  );
};

export default ClinicListing;
