import React, { Fragment } from 'react';
import BookAppointment from '../BookAppointment';
import '../../stylesheets/userlanguagesection.scss';

function getLanguageStrings(languages) {
  return `Speaks ${languages.map(lang => lang.name).join(', ')}`;
}

const UserLanguageSection = ({
  languages = [],
  crossTabShown = false,
  displayName,
  username,
  bookAppointmentSource,
}) => {
  return (
    <Fragment>
      <div className="user-language-section-left">
        <img
          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-languages@3x.png?v6.0.9"
          alt="User Languages"
        />
        <div className="user-languages-text">
          {getLanguageStrings(languages)}
        </div>
      </div>
      <div className="user-language-section-right">
        {crossTabShown && (
          <BookAppointment
            doctorsName={displayName}
            doctorsUsername={username}
            hasAccess
            showDesktop
            source={bookAppointmentSource}
          />
        )}
      </div>
    </Fragment>
  );
};

export default UserLanguageSection;
