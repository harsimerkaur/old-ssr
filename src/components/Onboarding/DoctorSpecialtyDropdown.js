import React, { useState, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import SpecialtySelector from './SpecialtySelector';
import { setDrType } from '../../actions/authentication';
import '../../stylesheets/dropdown.scss';

function getStateValues(doctorType) {
  if (doctorType === null) {
    return ['', true];
  }
  return [doctorType.name, false];
}

const DoctorSpecialtyDropdown = () => {
  const { tagList = {}, doctorType } = useSelector(
    store => store.authenticationReducer
  );
  const dispatch = useDispatch();

  const initialStateValues = getStateValues(doctorType);

  const [selected, setSelected] = useState(initialStateValues[0]);
  const [placeholder, setPlaceholder] = useState(initialStateValues[1]);
  const [selectedItem, setSelectedItem] = useState({});
  const [listVisible, setListVisible] = useState(false);

  function select(item) {
    setSelected(item.name);
    setSelectedItem(item);
    setPlaceholder(false);
    dispatch(setDrType(item));
  }

  function hide() {
    setListVisible(false);
    document.removeEventListener('click', hide);
  }

  function show() {
    setListVisible(true);
    document.addEventListener('click', hide);
  }

  function renderListItems() {
    const { tags = [] } = tagList;
    return tags.map(tag => {
      return (
        <div
          className="tag-container"
          onClick={() => select(tag)}
          key={tag.id}
          role="button"
        >
          <div className="tag-name-container">
            <img className="tag-symbol" src={tag.image} alt={tag.name} />
            <div className="tag-name">{tag.name}</div>
          </div>
        </div>
      );
    });
  }

  return (
    <Fragment>
      <div className={`dropdown-container ${listVisible ? 'show' : ''}`}>
        <div className="dropdown-display" onClick={show} role="button">
          <div className="ui dropdown selection custom-select">
            <div className="default-text">
              {placeholder && <p>I am - </p>}
              {selected}
            </div>
            <i
              className="fa fa-sort-desc icon bottom-21px"
              aria-hidden="true"
            />
          </div>
        </div>
        <div className="dropdown-list">
          <div
            style={{
              height: '370px',
              boxShadow:
                '0 19px 38px rgba(0, 0, 0, 0.22), 0 15px 12px rgba(0, 0, 0, 0.06)',
            }}
          >
            {renderListItems()}
          </div>
        </div>
      </div>
      <SpecialtySelector specialty={selectedItem} isDisabled={placeholder} />
    </Fragment>
  );
};

export default DoctorSpecialtyDropdown;
