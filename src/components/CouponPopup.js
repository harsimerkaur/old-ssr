import React, { Component } from 'react';
import CrossIcon from './CrossIcon';
import GenieStore from '../stores/GenieStore';
import ActionConstants from '../constants/ActionConstants';
import '../componentcss/discussioncard-login.css';
import '../componentcss/coupon-popup.css';

const KEY_CODES = {
  ESC: 27,
};

class CouponPopup extends Component {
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

  handleChangeValue = event => {
    this.setState({
      codeValue: event.target.value,
      submitStatus: 'INITIAL',
      buttonClass: '',
    });
  };

  handleAccessCodeSumbmit = event => {
    event.stopPropagation();
    event.preventDefault();
    const { codeValue } = this.state;
    if (codeValue.trim().length === 0) {
      this.setState({
        submitStatus: 'ENTER COUPON CODE',
        buttonClass: 'invalid',
      });
    } else {
      this.props.handleSubmitForm({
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
    const { action } = this.props;
    const { codeValue } = this.state;

    return (
      <section>
        <input
          type="checkbox"
          id="login-popup-checkbox"
          defaultChecked={action.length > 0}
        />

        <div className="login-popup-overlay" onClick={this.closePopup} />

        <div className="login-popup-modal">
          <button className="svg-button" onClick={this.closePopup}>
            <CrossIcon />
          </button>
          <div className="login-popup-modal-content">
            <header>
              <h1 className="header-text-top-bold">{action}</h1>
            </header>
            <div className="form-area">
              <form onSubmit={this.handleAccessCodeSumbmit}>
                <input
                  type="text"
                  value={codeValue}
                  onChange={this.handleChangeValue}
                  autoFocus
                />
                {this.getButtonToRender()}
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

CouponPopup.defaultProps = {
  defaultCodeValue: '',
};

export default CouponPopup;
