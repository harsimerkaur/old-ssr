import React, { Fragment } from 'react';
import ClockIcon from '../../icons/ClockIcon';
import '../../../componentcss/clinicdetails.css';

const ClinicDetails = ({
  clinic_name,
  address_details,
  consultation_fees,
  schedule,
}) => {
  const { city, address_line } = address_details;
  const { pretty_day_schedule } = schedule;
  return (
    <Fragment>
      <h3 className="doc-hospital-name">{clinic_name}</h3>
      <h4 className="doc-hospital-address">{city}</h4>
      <p className="doc-complete-address">{address_line}</p>
      {(pretty_day_schedule !== null || consultation_fees) && (
        <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding padding-all-16">
          {pretty_day_schedule !== null && (
            <div className="col-lg-6 col-md-6 col-xs-12 col-sm-6 nopadding">
              <div className="clinic-days-open">
                <div className="clockicon-svg">
                  <ClockIcon />
                </div>
                <div>
                  <div className="days-color">
                    {pretty_day_schedule[0].days_string}
                  </div>
                  <div className="time-color">
                    {pretty_day_schedule[0].session}
                  </div>
                </div>
              </div>
            </div>
          )}

          {consultation_fees && (
            <div className="col-lg-6 col-md-6 col-xs-12 col-sm-6 nopadding mobile-padding-for-time">
              <div className="days-color">Rs {consultation_fees}</div>
              <div className="time-color">
                This fee is indicative and might vary
              </div>
            </div>
          )}
        </div>
      )}
    </Fragment>
  );
};
export default ClinicDetails;
