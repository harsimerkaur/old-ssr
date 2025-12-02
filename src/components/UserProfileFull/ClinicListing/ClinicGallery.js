import React from 'react';
import '../../../componentcss/clinicgallery.css';

const ClinicGallery = ({ photos }) => {
  const renderImages = obj => {
    return (
      <div className="clinic-pic-div" key={obj.id}>
        <img src={obj.url} alt="clinic_image" className="clinic-pic" />
      </div>
    );
  };
  return (
    <div className="clinic-gallery">{photos.map(obj => renderImages(obj))}</div>
  );
};

export default ClinicGallery;
