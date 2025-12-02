import React from 'react';
import '../componentcss/experiment_banner_links.css';

const ExperimentBannerLink = ({ link }) => {
  return (
    <a
      href={link}
      target="_blank"
      className="banner-links visible-xs"
      rel="noopener noreferrer"
    >
      Book Appointment
    </a>
  );
};

export default ExperimentBannerLink;
