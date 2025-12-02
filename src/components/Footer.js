import React, { Fragment } from 'react';
import { currentYear } from '../constants/AppConstants';
import {
  PHONE_NUMBER,
  ANDROID_APP_URL,
  IOS_APP_URL,
  REGISTERED_COMPANY_NAME,
  CONTACT_EMAIL,
  ADDRESS,
} from '../constants/CompanyData';
import '../componentcss/footer.css';

const Footer = () => (
  <div className="footer_all clearfix">
    <div className="row">
      <div className="col-lg-2 col-sm-6 col-md-2 col-xs-12">
        <ul className="order">
          <li className="footer_curofy">CUROFY</li>
          {/* <li className="order_li">
            <a
              href="https://curofy.com/team"
              target="_blank"
              rel="noopener noreferrer"
            >
              About
            </a>
          </li> */}
          {/* <li className="order_li">
            <a
              href="http://blog.curofy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Blog
            </a>
          </li> */}
          <li className="order_li">
            <a
              href="https://curofy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Careers
            </a>
          </li>
          {/* <li className="order_li">
            <a
              href="https://curofy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Press
            </a>
          </li> */}
        </ul>
      </div>
      <div className="col-lg-3 col-sm-6 col-md-3 col-xs-12">
        <ul className="order">
          <li className="footer_curofy">PRODUCTS & MOBILE APP</li>
          <li className="order_li">
            <a href={ANDROID_APP_URL} target="_blank" rel="noopener noreferrer">
              Curofy Android App{' '}
            </a>
          </li>
          <li className="order_li">
            <a href={IOS_APP_URL} target="_blank" rel="noopener noreferrer">
              Curofy iOS App
            </a>
          </li>
          {/* <li className="order_li">
            <a
              href="https://recruiter.curofy.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Recruiters
            </a>
          </li> */}
          {/* <li className="order_li">
            <a
              href="https://dealers.curofy.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Medtech Devices
            </a>
          </li> */}
        </ul>
      </div>
      <div className="col-lg-3 col-sm-6 col-md-3 col-xs-12">
        <ul className="order">
          <li className="footer_curofy">MORE</li>
          <li className="order_li">
            <a
              href="https://curofy.com/pharma"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pharmaceutical
            </a>
          </li>
          <li className="order_li">
            <a
              href="https://curofy.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
          </li>
          <li className="order_li">
            <a
              href="https://curofy.com/terms"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms & Conditions
            </a>
          </li>
          <li className="order_li">
            <a
              href="https://curofy.com/doctors-directory"
              target="_blank"
              rel="noopener noreferrer"
            >
              Doctors Directory
            </a>
          </li>
        </ul>
      </div>
      <div className="col-lg-3 col-sm-6 col-md-3 col-xs-12">
        <ul className="order">
          <li className="footer_curofy">ADDRESS</li>
          <li className="order_li">
            {ADDRESS.map((add, index) => (
              <Fragment key={add}>
                {add}
                {index !== ADDRESS.length - 1 && <br />}
              </Fragment>
            ))}
          </li>
          {/* <li className="order_li">
            <p>Call - {PHONE_NUMBER}</p>
          </li> */}
          <li className="order_li">
            <p>Email - {CONTACT_EMAIL}</p>
          </li>
        </ul>
      </div>
      <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <h3 className="copyright">
          © {currentYear} {REGISTERED_COMPANY_NAME} All rights Reserved.
        </h3>
      </div>
    </div>
  </div>
);

export default Footer;
