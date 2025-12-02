import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import CrossIcon from './CrossIcon';
import '../componentcss/headerfilterdropdown.css';

const HeaderFilterDropdown = ({ specialtySelected, hideDropdown, select }) => {
  const { flatFilters } = useSelector(store => store.discussionReducer);
  const [shownFilters, setShownFilters] = useState(flatFilters);

  function hide(event) {
    event.stopPropagation();
    event.preventDefault();
    const innerClass = document.getElementsByClassName('header-dropdown-inner');
    const outerClass = document.getElementsByClassName('header-dropdown-outer');
    if (
      event.currentTarget.id === 'remove' ||
      event.currentTarget.id === 'outer'
    ) {
      outerClass[0].classList.add('header-dropdown-outer-display-transparent');
      innerClass[0].classList.add('header-dropdown-inner-running');
      setTimeout(hideDropdown, 1000);
    }
  }

  function selectV(event, list) {
    event.preventDefault();
    event.stopPropagation();
    hideDropdown();
    select(list);
  }

  function inputValueChange(event) {
    event.stopPropagation();
    const searchString = event.target.value.toLowerCase();
    const updatedList = flatFilters.filter(item => {
      const regex = new RegExp(searchString.toLowerCase(), 'g');
      return Boolean(item.label.toLowerCase().match(regex));
    });
    setShownFilters(updatedList);
  }

  function filterSpecialty() {
    return shownFilters.map(listValue => {
      const isSelected = listValue.label === specialtySelected;
      const styles = {
        width: '100%',
        padding: '0',
        color: isSelected ? '#009b86' : '#263238',
        fontWeight: isSelected ? 'bold' : 'normal',
      };
      return (
        <div key={listValue.label}>
          <div>
            <div style={{ cursor: 'pointer' }}>
              <div
                className="sub-specialty-filter"
                onClick={e => selectV(e, listValue)}
              >
                <div style={styles}>{listValue.label}</div>
              </div>
            </div>
          </div>
        </div>
      );
    });
  }

  return (
    <div className="header-dropdown-outer" id="outer" onClick={hide}>
      <div className="header-dropdown-inner" id="inner" onClick={hide}>
        <div className="header-dropdown-filter-box">
          <div className="header-dropdown-remove-icon">
            <span id="remove" onClick={hide}>
              <CrossIcon />
            </span>
          </div>
          <div className="header-search-box-outer">
            <form className="header-search-form">
              <span className="icon">
                <i className="fa fa-search" />
              </span>
              <input
                className="header-search-input"
                type="text"
                id="search"
                name="search"
                placeholder="Select Specialty"
                onClick={e => e.stopPropagation()}
                onChange={inputValueChange}
                autoComplete="off"
              />
            </form>
          </div>
        </div>
        <div className="header-dropdown-list">
          <div className="header-dropdown-all-specialty-text" />
          <div className="dropdown-list-value">{filterSpecialty()}</div>
        </div>
      </div>
    </div>
  );
};

export default HeaderFilterDropdown;
