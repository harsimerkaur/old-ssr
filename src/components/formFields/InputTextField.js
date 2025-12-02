import React from 'react';

const InputTextField = ({
  name,
  display_name,
  required,
  _handleChange,
  _default,
}) => (
  <div className="flex-loan">
    <label className="loan-form-label">{display_name}</label>
    <input
      type="text"
      name={name}
      required={required}
      autoComplete="off"
      placeholder={display_name}
      onChange={_handleChange}
      defaultValue={_default}
    />
  </div>
);

export default InputTextField;
