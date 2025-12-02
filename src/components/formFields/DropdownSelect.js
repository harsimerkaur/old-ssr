import React from 'react';

const DropdownSelect = ({
  name,
  display_name,
  required,
  val,
  _handleChange,
  multipleSelect = false,
}) => (
  <div className="flex-loan">
    <label className="loan-form-label">{display_name}</label>
    <select
      name={name}
      required={required}
      onChange={_handleChange}
      multiple={multipleSelect}
    >
      {!multipleSelect && <option value="">Select an option</option>}
      {val.map(values => (
        <option value={values} key={values}>
          {values}
        </option>
      ))}
    </select>
  </div>
);

export default DropdownSelect;
