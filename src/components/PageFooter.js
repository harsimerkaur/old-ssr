import React, { Fragment } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { currentYear } from '../constants/AppConstants';
import {
  PHONE_NUMBER,
  ANDROID_APP_URL,
  IOS_APP_URL,
  REGISTERED_COMPANY_NAME,
  CONTACT_EMAIL,
  ADDRESS,
} from '../constants/CompanyData';
import '../componentcss/pagefooter.css';
import { getColor, mediaSizes, leftAreaWidth } from '../styled/variables';

const Footer = styled.footer`
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 16px;
  padding-left: ${leftAreaWidth};
  width: 100%;
  margin-top: 16px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 0;
  }
`;

const UpperWrapper = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    flex-direction: column;
  }
  > * {
    flex: 1;
  }
`;

const ListingItems = styled.ul`
  padding: 0;
  margin: 0;
`;

const ListHead = styled.li`
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 2.4px;
  color: ${({ theme }) => getColor(theme).text.primary};
  line-height: 3;
  font-weight: 600;
`;

const ListItem = styled.li`
  font-size: 14px;
  line-height: 1.8;
  color: ${({ theme }) => getColor(theme).text.secondary};
  a {
    color: inherit;
  }
`;

const CopyrightHead = styled.h3`
  padding: 0;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const PageFooter = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  return (
    <Footer data-role="page-footer">
      <UpperWrapper>
        <ListingItems>
          <ListHead>CUROFY</ListHead>
          <ListItem>
            <a href="https://curofy.com/news">Medical News</a>
          </ListItem>
          <ListItem>
            <a href="https://curofy.com/doctor_search">Search Doctors</a>
          </ListItem>
          <ListItem>
            <a href="https://curofy.com/medical-events">Medical Events</a>
          </ListItem>
          {!OtpVerified && (
            <ListItem>
              <Link to="/login">Login/ Signup</Link>
            </ListItem>
          )}
        </ListingItems>

        <ListingItems>
          <ListHead>PRODUCTS & MOBILE APP</ListHead>
          <ListItem>
            <a href={ANDROID_APP_URL}>Curofy Android App</a>
          </ListItem>
          <ListItem>
            <a href={IOS_APP_URL}>Curofy iOS App</a>
          </ListItem>
          {/* <ListItem>
            <a href="https://recruiter.curofy.com">Recruiters</a>
          </ListItem> */}
          {/* <ListItem>
            <a href="https://dealers.curofy.com/">Medtech Devices</a>
          </ListItem> */}
        </ListingItems>

        <ListingItems>
          <ListHead>MORE</ListHead>
          {/* <ListItem>
            <a href="https://curofy.com/team">Team</a>
          </ListItem> */}
          <ListItem>
            <a href="https://curofy.com/privacy">Privacy Policy</a>
          </ListItem>
          <ListItem>
            <a href="https://curofy.com/terms">Terms & Conditions</a>
          </ListItem>
          <ListItem>
            <a href="https://curofy.com/doctors-directory">Doctors Directory</a>
          </ListItem>
        </ListingItems>

        <ListingItems>
          <ListHead>ADDRESS</ListHead>
          <ListItem>
            <p>
              {ADDRESS.map((add, index) => (
                <Fragment key={add}>
                  {add}
                  {index !== ADDRESS.length - 1 && <br />}
                </Fragment>
              ))}
            </p>
          </ListItem>
          {/* <ListItem>
            <p>Call - {PHONE_NUMBER}</p>
          </ListItem> */}
          <ListItem>
            <p>Email - {CONTACT_EMAIL}</p>
          </ListItem>
        </ListingItems>
      </UpperWrapper>
      <CopyrightHead>
        © {currentYear} {REGISTERED_COMPANY_NAME} All rights Reserved.
      </CopyrightHead>
    </Footer>
  );
};

export default PageFooter;
