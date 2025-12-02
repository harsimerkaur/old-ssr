import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { push } from 'connected-react-router';
import { signupUser } from '../../actions/authentication';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/signupdetails.css';

const SignUpDetails = () => {
  const { flagSignUp, facebookSignUp } = useSelector(
    store => store.authenticationReducer
  );
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState('');
  const [firstNameRequired, setFirstNameRequired] = useState(false);
  const [lastName, setLastName] = useState('');
  const [lastNameRequired, setLastNameRequired] = useState(false);
  const [city, setCity] = useState('');
  const [cityRequired, setCityRequired] = useState(false);
  const [email, setEmail] = useState('');
  const [emailRequired, setEmailRequired] = useState(false);
  const [mciRegNo, setMCIRegNo] = useState('');
  const [clicked1, setClicked1] = useState(false);

  useEffect(() => {
    if (flagSignUp !== 2) {
      dispatch(push('/login'));
    } else {
      Mixpanel.track('WebNewSignUpLogin', {
        action: 'specialty_details_page_open',
      });
    }
  }, []);

  function handleChangeFname(event) {
    setFirstName(event.target.value);
    setFirstNameRequired(false);
  }

  function handleChangeLname(event) {
    setLastName(event.target.value);
    setLastNameRequired(false);
  }

  function handleChangeCity(event) {
    setCity(event.target.value);
    setCityRequired(false);
  }

  function handleChangeEmail(event) {
    setEmail(event.target.value);
    setEmailRequired(false);
  }

  function handleMCIChange(event) {
    setMCIRegNo(event.target.value);
  }

  function submit(event) {
    event.preventDefault();
    if (clicked1 === false) {
      if (firstName === null || firstName.length === 0) {
        setFirstNameRequired(true);
        return;
      }

      if (lastName === null || lastName.length === 0) {
        setLastNameRequired(true);
        return;
      }

      if (email !== null || facebookSignUp) {
        if (email.length > 0 || facebookSignUp) {
          if (city !== null && city.length > 0) {
            dispatch(
              signupUser({
                first_name: firstName,
                last_name: lastName,
                city,
                mci_reg_no: mciRegNo,
                email,
              })
            );
            setClicked1(true);
          } else {
            setCityRequired(true);
          }
          return;
        }
      }
      setEmailRequired(true);
    }
  }

  return (
    <div className="user-reg-details-section clearfix">
      <div className="back-image-full-new">
        <div className="col-xs-12 col-sm-12 col-md-12 nopadding">
          <div className="back-clr-opacity-new">
            <div className="personal-details-sec">
              <div className="left_arrow visible-xs">
                <Link to="/signup">
                  <i className="fa fa-arrow-left" />
                </Link>
              </div>
              <div className="header-text_signup">
                <h1
                  className="header-text-top-bold"
                  style={{ marginBottom: '4px' }}
                >
                  Personal details
                </h1>
                <h2
                  className="header-text-top"
                  style={{ marginBottom: '30px' }}
                >
                  It helps to faster your Verify process
                </h2>
              </div>

              <div className="user-details-form">
                <form onSubmit={submit}>
                  <div className="user-name-details">
                    <div
                      className="input-field-container"
                      style={{ marginRight: '10px' }}
                    >
                      <p className="dr-text">Dr.</p>
                      <input
                        id="first-name"
                        type="text"
                        value={firstName}
                        placeholder="First Name"
                        onChange={handleChangeFname}
                        autoComplete="off"
                        className="user-detail"
                        required
                      />
                    </div>
                    <div className="input-field-container">
                      <input
                        id="last-name"
                        type="text"
                        value={lastName}
                        placeholder="Last Name"
                        onChange={handleChangeLname}
                        autoComplete="off"
                        className="user-detail"
                        required
                      />
                    </div>
                  </div>
                  {firstNameRequired && (
                    <p style={{ color: 'red', fontSize: '12px' }}>
                      First Name is required
                    </p>
                  )}

                  {lastNameRequired && (
                    <p style={{ color: 'red', fontSize: '12px' }}>
                      Last Name is required
                    </p>
                  )}

                  {!facebookSignUp && (
                    <div className="input-field-container">
                      <input
                        id="email"
                        type="email"
                        value={email}
                        placeholder="Email"
                        onChange={handleChangeEmail}
                        autoComplete="off"
                        className="user-detail"
                        required
                      />
                    </div>
                  )}

                  {!facebookSignUp && emailRequired && (
                    <p style={{ color: 'red', fontSize: '12px' }}>
                      Email is required
                    </p>
                  )}

                  <div className="input-field-container">
                    <input
                      id="last-name"
                      type="text"
                      value={city}
                      placeholder="City"
                      onChange={handleChangeCity}
                      autoComplete="off"
                      className="user-detail"
                      required
                    />
                  </div>

                  {cityRequired && (
                    <p style={{ color: 'red', fontSize: '12px' }}>
                      City is required
                    </p>
                  )}
                  <div className="input-field-container">
                    <input
                      id="mci-details"
                      type="text"
                      value={mciRegNo}
                      placeholder="MCI / State / CCIM Registration No."
                      onChange={handleMCIChange}
                      autoComplete="off"
                      className="user-detail"
                    />
                  </div>

                  <div
                    className="input-field-container"
                    style={{ marginTop: '30px', border: 'none' }}
                  >
                    <div className="btn-sbt">
                      {clicked1 ? (
                        <button type="button" className="buttonload">
                          <i className="fa fa-refresh fa-spin" />
                          Loading
                        </button>
                      ) : (
                        <button type="submit" className="get-btn">
                          I am Done
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpDetails;
