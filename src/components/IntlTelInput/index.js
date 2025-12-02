// @flow

import React, { Component } from 'react';
import Dropdown from '../icons/Dropdown';
import getCountries from './AllCountries';
import '../../componentcss/intl-tel-input.css';
import '../../componentcss/countries.css';

type Country = {
  name: string,
  iso2: string,
  dialCode: string,
  priority: number,
  areaCodes: ?Array<string>,
};

type CountriesList = Array<Country>;

type Props = {
  preferred: Array<string>,
  onPhoneNumberChange: (Country, string) => void,
  placeholder: string,
  autoFocus: boolean,
  defaultValue: string,
  errorMessage: string,
  isRequired: boolean,
};

type State = {
  selected: string,
  selectedCountry: Country,
  inputValue: string,
};

const countriesData: CountriesList = getCountries();

class IntlTelInput extends Component<Props, State> {
  static defaultProps = {
    preferred: ['in'],
    placeholder: 'Enter number',
    autoFocus: true,
    defaultValue: '',
    errorMessage: '',
    isRequired: false,
    className: '',
  };

  state = {
    selected: this.props.preferred[0],
    selectedCountry: countriesData.filter(
      country => country.iso2 === this.props.preferred[0]
    )[0],
    inputValue: this.props.defaultValue ? this.props.defaultValue : '',
  };

  componentDidMount() {
    document.addEventListener('click', this.hideDropdown, false);
    this.handleInputChange(undefined, false);
  }

  componentWillUnmount() {
    document.removeEventListener('click', this.hideDropdown, false);
  }

  hideDropdown = (e: MouseEvent) => {
    const { flagContainer } = this.refs;
    // 3rd children is the input box itself, which comes in 2nd condition down so handle it before
    if (flagContainer.children[2].contains(e.target)) {
      this.toggleCheckboxState();
      return;
    }
    // this would mean the label and the dropdown list itself
    if (flagContainer.contains(e.target)) {
      return;
    }
    // body click
    this.toggleCheckboxState();
  };

  toggleCheckboxState = () => {
    this.refs.flagContainer.children[0].checked = false;
  };

  selectListItem = (e: SyntheticMouseEvent<HTMLLIElement>) => {
    const selected = e.currentTarget.dataset.id;
    this.setState(
      {
        selected,
        selectedCountry: countriesData.filter(
          country => country.iso2 === selected
        )[0],
      },
      () => {
        this.handleInputChange();
        this.toggleCheckboxState();
      }
    );
  };

  getArrayOfLists = (
    countriesList: CountriesList
  ): Array<React$Element<'li'>> =>
    countriesList.map(({ iso2, name, dialCode }) => (
      <li key={iso2} onClick={this.selectListItem} data-id={iso2}>
        <div className={`flag ${iso2}`} />
        <span className="country-name">{name}</span>
        <span className="dial-code">+{dialCode}</span>
      </li>
    ));

  getSelectedCountry = () =>
    countriesData.filter(country => country.iso2 === this.state.selected)[0];

  handleInputChange = (
    e?: SyntheticInputEvent<HTMLInputElement>,
    updateValue?: boolean = true
  ) => {
    const { onPhoneNumberChange, defaultValue } = this.props;
    const { selectedCountry } = this.state;
    let setValue = e === undefined ? '' : e.target.value;
    setValue = updateValue ? setValue : defaultValue;
    onPhoneNumberChange(selectedCountry, setValue);
    this.setState({
      inputValue: setValue,
    });
  };

  preferredCountries = (): CountriesList =>
    countriesData.filter(country =>
      this.props.preferred.includes(country.iso2)
    );

  onPaste = event => {
    event.preventDefault();
    // event.clipboardData is undefined in IE
    if (event.clipboardData) {
      const text = event.clipboardData.getData('text');
      document.execCommand('insertText', false, text);
    } else if (window.clipboardData) {
      const text = window.clipboardData.getData('Text');
      window
        .getSelection()
        .getRangeAt(0)
        .insertNode(document.createTextNode(text));
    }
  };

  render() {
    const {
      placeholder,
      autoFocus,
      errorMessage,
      defaultValue,
      isRequired,
      className,
    } = this.props;
    const { selectedCountry, inputValue } = this.state;

    const shouldShowError = errorMessage.length > 0;
    const inputClassName = shouldShowError ? 'error-state' : '';
    const extraInfo = shouldShowError ? errorMessage : '* Required';

    return (
      <div className={`intl ${className}`} ref="flagContainer">
        <input type="checkbox" name="drop" id="drop" />
        <label htmlFor="drop">
          <div className={`flag ${selectedCountry.iso2}`} />
          <span className="dial-code">+{selectedCountry.dialCode}</span>
          <Dropdown />
        </label>
        <div className="input-wrapper">
          <div className="input-area">
            <input
              type="number"
              name="tel"
              id="tel"
              onChange={this.handleInputChange}
              onPaste={this.onPaste}
              autoFocus={defaultValue === '' ? autoFocus : false}
              value={inputValue}
              className={inputClassName}
              required={isRequired}
            />
            <label htmlFor="tel">{placeholder}</label>
          </div>
          <span
            className={`extra-info ${inputClassName} ${
              shouldShowError ? 'required' : 'not_required'
            }`}
          >
            {extraInfo}
          </span>
        </div>
        <ul className="flags">
          {this.getArrayOfLists(this.preferredCountries())}
          <li className="divider" />
          {this.getArrayOfLists(countriesData)}
        </ul>
      </div>
    );
  }
}

export default IntlTelInput;
