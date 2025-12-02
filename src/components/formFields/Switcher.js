import React, { useState } from 'react';
import '../../componentcss/switcher.css';

const Switcher = ({ labelText, inputName, onChangeHandler }) => {
  const [checked, setChecked] = useState(false);

  function onChange(e) {
    onChangeHandler(!checked);
    setChecked(!checked);
  }

  return (
    <span>
      <div className={`switcher ${checked ? 'switcher-checked' : ''}`}>
        <div className="switcher__track" />
        <div className="switcher__thumb-underlay">
          <div className="switcher__thumb">
            <input
              type="checkbox"
              id="switcher-checkbox"
              className="switcher__control"
              role="switch"
              checked={checked}
              onChange={onChange}
              name={inputName}
            />
          </div>
        </div>
      </div>
      {labelText.length > 0 && (
        <label htmlFor="switcher-checkbox" className="switcher-label">
          {labelText}
        </label>
      )}
    </span>
  );
};

Switcher.defaultProps = {
  labelText: '',
  inputName: '',
  onChangeHandler: () => {},
};

export default Switcher;
