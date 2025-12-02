import React, { Component } from 'react';
import ConferenceForm from './ConferenceForm';
import CrossIcon from '../CrossIcon';
import GenieStore from '../../stores/GenieStore';
import ActionConstants from '../../constants/ActionConstants';
import '../../componentcss/discussioncard-login.css';
import '../../componentcss/coupon-popup.css';

const KEY_CODES = {
  ESC: 27,
};

class ConferencePopup extends Component {
  state = {
    codeValue: this.props.defaultCodeValue,
    submitStatus: 'INITIAL',
    buttonClass: '',
  };

  componentDidMount() {
    GenieStore.addChangeListener(
      ActionConstants.COUPON_CODE_ERROR,
      this.couponCodeError
    );
    // check for escape press
    document.addEventListener('keyup', this.handleEscapePress);
  }

  componentWillUnmount() {
    GenieStore.removeChangeListener(
      ActionConstants.COUPON_CODE_ERROR,
      this.couponCodeError
    );
    document.removeEventListener('keyup', this.handleEscapePress);
  }

  handleEscapePress = e => {
    if (e.keyCode === KEY_CODES.ESC) {
      this.props.togglePopup();
    }
  };

  couponCodeError = msg => {
    this.setState({
      submitStatus: msg.toUpperCase(),
      buttonClass: 'invalid',
    });
  };

  closePopup = e => {
    e.stopPropagation();
    this.props.togglePopup();
  };

  handleAccessCodeChange = event => {
    this.setState({
      codeValue: event.target.value,
      submitStatus: 'INITIAL',
      buttonClass: '',
    });
  };

  handleAccessCodeSumbmit = dataToSend => {
    const { codeValue } = this.state;
    if (codeValue.trim().length === 0) {
      this.setState({
        submitStatus: 'ENTER COUPON CODE',
        buttonClass: 'invalid',
      });
    } else {
      this.props.handleSubmitForm({
        ...dataToSend,
        accessCode: codeValue,
      });
      this.setState({
        submitStatus: 'SUBMITTING',
        buttonClass: 'submitting',
      });
    }
  };

  getButtonToRender = () => {
    const { submitStatus, buttonClass } = this.state;
    switch (submitStatus) {
      case 'INITIAL':
        return (
          <button type="submit" className="btn submit-button">
            GET COUPON
          </button>
        );
      default:
        return (
          <div className={`btn submit-button ${buttonClass}`}>
            {submitStatus}
          </div>
        );
    }
  };

  render() {
    const { educations } = this.props;
    const { codeValue } = this.state;

    return (
      <section>
        <input type="checkbox" id="login-popup-checkbox" defaultChecked />

        <div className="login-popup-overlay" onClick={this.closePopup} />

        <div className="login-popup-modal">
          <button className="svg-button" onClick={this.closePopup}>
            <CrossIcon />
          </button>
          <div className="login-popup-modal-content">
            <div className="form-area">
              <ConferenceForm
                handleAccessCodeSumbmit={this.handleAccessCodeSumbmit}
                educations={educations}
                codeValue={codeValue}
                handleAccessCodeChange={this.handleAccessCodeChange}
                getButtonToRender={this.getButtonToRender}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }
}

ConferencePopup.defaultProps = {
  defaultCodeValue: '',
};

export default ConferencePopup;
