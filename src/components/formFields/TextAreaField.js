import React from 'react';

const TextAreaField = ({
  name,
  display_name,
  required,
  _handleChange,
  _default,
}) => (
  <div className="flex-loan">
    <label className="loan-form-label">{display_name}</label>
    <textarea
      type="text"
      name={name}
      required={required}
      style={{ height: '80px' }}
      autoComplete="off"
      placeholder={display_name}
      onChange={_handleChange}
      defaultValue={_default}
    />
  </div>
);

export default TextAreaField;
