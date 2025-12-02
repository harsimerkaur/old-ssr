import React from 'react';
import '../../componentscss/upgradeMain.scss';
import phoneCurofy from '../../img/crossV2-mockup.gif';
import phoneCurofyMobile from '../../img/crossV2-x-mockup-mobile.gif';
import medicalCase from '../../img/ic-medical-case.png';
import medicalNews from '../../img/ic-medical-news.png';
import quiz from '../../img/ic-quizzes.png';
import appointment from '../../img/ic-appointments.png';
import prescription from '../../img/ic-e-prescription.png';
import payment from '../../img/ic-payment.png';
import analytics from '../../img/ic-analytics.png';
import eConsult from '../../img/ic-e-consult.png';
import chat from '../../img/ic-chat.png';
import remoteMonitoring from '../../img/ic-remote-monitoring.png';
import patientApp from '../../img/ic-patient-app.png';
import staffAccess from '../../img/ic-staff-access.png';
import multiDeviceApp from '../../img/ic-multi-device-app.png';
import dedicatedSupport from '../../img/ic-dedicated-support.png';
import complianceLeader from '../../img/ic-compliance-leader.png';
import connectMobile from '../../img/img-connect.png';
import professionalDevelopment from '../../img/ic-professional-development.png';
import laptop from '../../img/ic-laptop.png';
import conversePhone from '../../img/img-phone-converse.png';
import banner from '../../img/img-banner.png';
import bannerMobile from '../../img/img-banner-for-mobile.png';
import UpgradeHeader from './UpgradeHeader';
import UpgradeFooter from './UpgradeFooter';

export default function UpgradeMain() {
  return (
    <React.Fragment>
      <head>
        <link
          rel="stylesheet"
          href="https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <div style={{ width: '100vw', padding: '0px' }} className="main-home-bg">
        <UpgradeHeader />
        <div
          className="home-page-header-container"
          style={{
            backgroundImage: `url(${banner})`,
          }}
        >
          <div className="body-container">
            <div className="container">
              <div className="row">
                <div className="main-heading-container">
                  <div className="main-heading text-align-left">
                    RoundGlass Curofy <br />{' '}
                    <p
                      className="banner-heading-span"
                      style={{ fontSize: '48px', marginTop: '1rem' }}
                    >
                      {' '}
                      is now part of
                    </p>{' '}
                    RoundGlass Cross
                  </div>
                  <img
                    className="converse-banner-phone"
                    src={conversePhone}
                    width="359px"
                    height="512px"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="explore-cross-plus-main-container flex-wrap">
          <div className="explore-cross-plus-heading px-13">
            RoundGlass Curofy, your favorite medical app, is now part of
            RoundGlass Cross, the most comprehensive platform for doctors in
            India.
          </div>
          <div className="explore-cross-plus-sub-heading">
            With this upgrade, you'll have access to all the features you've
            always loved about RoundGlass Curofy such as medical case discussion
            and medical updates, as well as some exciting new features that will
            change the way you manage your clinic and practice.
          </div>
          <div>
            <button className="explore-cross-plus-btn mt-6">
              <a
                href="https://doctor.rgcross.com/"
                style={{ color: '#ffffff' }}
              >
                EXPLORE CROSS
              </a>
            </button>
          </div>
        </div>
        <div className="reach-app-container d-flex pt-6 pb-6 justify-content-center">
          <div className="reach-app-heading-container-mobile pt-6">
            <div className="reach-app-heading">
              Curofy - same,
              <span style={{ color: '#fc5c2b', fontWeight: 600 }}>
                {' '}
                but better
              </span>
            </div>
            <div className="curofy-separator-line"></div>
          </div>
          <div className="reach-app-mobile-img-container-desktop pt-14">
            <img src={phoneCurofy} width="293px" height="620px" alt="" />
          </div>
          <div className="reach-app-mobile-img-container-mobile pt-14">
            <img src={phoneCurofyMobile} width="293px" height="620px" alt="" />
          </div>
          <div className="reach-app-content-container pt-12 ml-8 ">
            <div className="reach-app-heading-desktop-container">
              <div className="reach-app-heading">
                Curofy - same,
                <span style={{ color: '#fc5c2b', fontWeight: 600 }}>
                  {' '}
                  but better
                </span>
              </div>
              <div className="curofy-separator-line"></div>
            </div>
            <div className="curofy-vision-heading">
              Curofy started with a vision to bridge the gaps in continuous
              learning, networking and professional development that are unique
              to the medical fraternity. Through the pandemic, Curofy joined the
              RoundGlass family to take advantage of RoundGlass Cross' diverse
              initiatives across the wellbeing continuum.
              <br />
              <br />
              As we integrate Curofy within RoundGlass Cross, we will continue
              to develop and improve all features of the Curofy app which have
              helped you in the past.
            </div>
            <div className="curofy-card-list-container">
              <div className="curofy-card-item-container">
                <img
                  src={medicalCase}
                  height="48px"
                  width="48px"
                  alt="icon-linked-in"
                />
                <div className="ml-4">
                  <div className="curofy-card-heading">
                    Medical Case Discussion
                  </div>
                  <div className="curofy-card-sub-heading">
                    50,000+ cases shared in 2021; read over 30 lakh times.
                  </div>
                </div>
              </div>
              <br />

              <div className="curofy-card-item-container">
                <img
                  src={medicalNews}
                  height="48px"
                  width="48px"
                  alt="icon-linked-in"
                />
                <div className="ml-4">
                  <div className="curofy-card-heading">Medical News </div>
                  <div className="curofy-card-sub-heading">
                    500+ news articles published on COVID 19; read over 1 lakh
                    times.
                  </div>
                </div>
              </div>

              <br />

              <div className="curofy-card-item-container">
                <img
                  src={quiz}
                  height="48px"
                  width="48px"
                  alt="icon-linked-in"
                />
                <div className="ml-4">
                  <div className="curofy-card-heading">Quizzes</div>
                  <div className="curofy-card-sub-heading">
                    400+ users attempt a quiz everyday.
                  </div>
                </div>
              </div>

              <br />

              <div className="curofy-card-item-container">
                <img
                  src={professionalDevelopment}
                  height="48px"
                  width="48px"
                  alt="icon-linked-in"
                />
                <div className="ml-4">
                  <div className="curofy-card-heading">
                    Professional Development
                  </div>
                  <div className="curofy-card-sub-heading">
                    Grow your practice; get financial services from top
                    providers.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="coming-soon-main-container flex-wrap">
          <div className="coming-soon-heading">Coming soon: </div>
          <div className="coming-soon-sub-heading mt-3">
            India’s first ever subscription for a global leading publication -
            exclusively on RoundGlass Cross{' '}
          </div>
        </div>
        <div className="care-container">
          <div className="care-heading pt-10">
            Supercharge your practice with{' '}
            <span style={{ color: '#fc5c2b', fontWeight: 600 }}>Care</span>
          </div>
          <div className="care-separator-line"></div>
          <div className="laptop-container-mobile">
            <img src={laptop} width="352px" height="288px" alt="" />
          </div>
          <div className="care-content-container d-flex justify-content-end">
            <div className="care-intro-container">
              <div className="care-intro-heading">
                Care is a revolutionary new way to manage your practice.
              </div>
              <div className="care-intro-sub-heading">
                It completely digitizes your clinic operations to help you see
                more patients and stay connected with them while also saving
                time.
              </div>
              <div>
                <button
                  className="register-btn mt-6"
                  style={{ width: '176px' }}
                >
                  <a
                    href="https://cross.round.glass/contact-us/"
                    style={{ color: '#ffffff' }}
                  >
                    GET FREE DEMO
                  </a>
                </button>
              </div>
            </div>
            <div className="laptop-container-desktop">
              <img src={laptop} width="100%" height="528px" alt="" />
            </div>
          </div>
        </div>
        <div className="options-container py-8">
          <div>
            <div className="options-heading">
              Administration
              <span style={{ fontWeight: 500, fontFamily: 'Montserrat' }}>
                {' '}
                on your fingertips
              </span>
            </div>
            <div className="option-card-wrapper mt-4">
              <div className="option-card">
                <img src={appointment} height="40px" width="40px" alt="" />
                <div className="option-card-title mt-1">Appointments</div>
              </div>
              <div className="option-card ml-2">
                <img
                  src={prescription}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">e-Prescriptions</div>
              </div>
              <div className="option-card mt-2">
                <img
                  src={payment}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Payments</div>
              </div>
              <div className="option-card ml-2 mt-2">
                <img
                  src={analytics}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Analytics</div>
              </div>
            </div>
          </div>
          <div>
            <div className="options-heading">
              <span style={{ fontWeight: 500, fontFamily: 'Montserrat' }}>
                Powerful{' '}
              </span>
              Telemedicine suite
            </div>
            <div className="option-card-wrapper mt-4">
              <div className="option-card">
                <img
                  src={eConsult}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">e-Consult</div>
              </div>
              <div className="option-card ml-2">
                <img
                  src={chat}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Chat</div>
              </div>
              <div className="option-card mt-2">
                <img
                  src={remoteMonitoring}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Remote Monitoring</div>
              </div>
              <div className="option-card ml-2 mt-2">
                <img
                  src={patientApp}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Patient App</div>
              </div>
            </div>
          </div>
          <div>
            <div className="options-heading">
              Configurable
              <span style={{ fontWeight: 500, fontFamily: 'Montserrat' }}>
                {' '}
                to your clinic{' '}
              </span>
            </div>
            <div className="option-card-wrapper mt-4">
              <div className="option-card">
                <img
                  src={staffAccess}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Staff Access</div>
              </div>
              <div className="option-card ml-2">
                <img
                  src={multiDeviceApp}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Multi-device App</div>
              </div>
              <div className="option-card mt-2">
                <img
                  src={dedicatedSupport}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Dedicated Support</div>
              </div>
              <div className="option-card ml-2 mt-2">
                <img
                  src={complianceLeader}
                  height="40px"
                  width="40px"
                  alt="icon-linked-in"
                />
                <div className="option-card-title mt-1">Compliance Leader</div>
              </div>
            </div>
          </div>
        </div>
        <div className="patient-app-container d-flex justify-content-center">
          <div className="patient-reach-mobile-conatiner">
            <div className="patient-app-heading">Expand your patient reach</div>
            <div className="one-stop-heading">
              One-stop solution for all care providers to list their practice
              and get an online address for free.
            </div>
          </div>
          <div className="patient-app-mobile-img-container">
            <img src={connectMobile} />
          </div>
          <div className="reach-app-content-container ">
            <div className="patient-reach-desktop-conatiner">
              <div className="patient-app-heading">
                Expand your patient reach
              </div>
              <div className="one-stop-heading">
                One-stop solution for all care providers to list their practice
                and get an online address for free.
              </div>
            </div>
            <div className="reach-app-list-container">
              <div className="reach-app-list-item-container">
                <div className="bullet"></div>
                <div className="reach-app-li">Free unbiased Listing</div>
              </div>
              <div className="reach-app-list-item-container">
                <div className="bullet"></div>
                <div className="reach-app-li">
                  Widest listing of hospitals and care providers
                </div>
              </div>
              <div className="reach-app-list-item-container">
                <div className="bullet"></div>
                <div className="reach-app-li">
                  Get discovered by millions of care seekers
                </div>
              </div>
              <div className="reach-app-list-item-container">
                <div className="bullet"></div>
                <div className="reach-app-li">
                  Become a part of our corporate doctor panel
                </div>
              </div>
            </div>
            <div className="create-clinic-heading ">
              Create your Clinic profile with RoundGlass Cross -{' '}
              <span
                style={{
                  fontWeight: 600,
                  fontFamily: 'Montserrat',
                  color: '#272727',
                }}
              >
                {' '}
                It's FREE
              </span>
            </div>
            <div>
              <button className="register-btn">
                <a
                  href="https://doctor.rgcross.com/"
                  style={{ color: '#ffffff' }}
                >
                  REGISTER FOR FREE
                </a>
              </button>
            </div>
          </div>
        </div>
        <UpgradeFooter />
      </div>
    </React.Fragment>
  );
}
