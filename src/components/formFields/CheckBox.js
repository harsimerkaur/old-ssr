import React from 'react';

const Checkbox = ({ name, display_name, required, _handleChange }) => (
  <div className="flex-loan-row">
    <input
      type="checkbox"
      name={name}
      required={required}
      autoComplete="off"
      placeholder={display_name}
      onChange={_handleChange}
    />
    &nbsp; <label className="loan-form-label">{display_name}</label>
  </div>
);

export default Checkbox;
