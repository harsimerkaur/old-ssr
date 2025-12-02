import React, { Component, Fragment } from 'react';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import NotFoundBanner from '../NotFoundBanner';
import NewsLoader from '../NewsLoader';
import ConferencePopup from './ConferencePopup';
import {
  getUserStatusForConference,
  submitConferenceCode,
} from '../../actions/ComponentAction';
import isMobile from '../../actions/VerifyMobileAction';
import AuthStore from '../../stores/AuthStore';
import GenieStore from '../../stores/GenieStore';
import ActionConstants from '../../constants/ActionConstants';
import { goBackHistory } from '../../actions/extras';
import withAppHeader from '../AppHeaderHoc';
import '../../componentcss/genie-component.css';
import '../../componentcss/conferencepass.css';

function isLoggedIn() {
  return true;
}

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

function getCouponHeaderComponent(organizer, customWebRoute) {
  const GenieHeader = withAppHeader(
    'app-header-text',
    organizer,
    GenieStore,
    ActionConstants.FETCHED_COUPON,
    customWebRoute,
    true,
    true
  );
  GenieHeader.displayName = 'GenieHeader';
  return <GenieHeader />;
}

class CouponCode extends Component {
  state = {
    isFetching: true,
    isCouponNotFound: false,
    couponImage: '',
    isRegistered: false,
    couponTitle: '',
    appDownloadLink: '',
    webDownloadLink: '',
    organizer: '',
    educations: [],
  };

  // If just couponCode, then split('-') would return a [couponCode], otherwise > 1 element array
  getCouponIdFromParams = () => this.props.params.couponId.split('-')[0];

  componentDidMount() {
    getUserStatusForConference({
      couponId: this.getCouponIdFromParams(),
    });
    GenieStore.addChangeListener(
      ActionConstants.FETCHED_COUPON,
      this.fetchedCoupon
    );
    GenieStore.addChangeListener(
      ActionConstants.SUBMIT_COUPON_SUCCESS,
      this.submitFormSuccess
    );
    GenieStore.addChangeListener(
      ActionConstants.COUPON_NOT_FOUND,
      this.couponNotFound
    );
  }

  componentWillUnmount() {
    GenieStore.removeChangeListener(
      ActionConstants.FETCHED_COUPON,
      this.fetchedCoupon
    );
    GenieStore.removeChangeListener(
      ActionConstants.SUBMIT_COUPON_SUCCESS,
      this.submitFormSuccess
    );
    GenieStore.removeChangeListener(
      ActionConstants.COUPON_NOT_FOUND,
      this.couponNotFound
    );
    AuthStore.setData('codeValue', undefined);
  }

  couponNotFound = () => {
    this.setState({
      isFetching: false,
      isCouponNotFound: true,
    });
  };

  fetchedCoupon = data => {
    const {
      is_registered,
      coupon_image,
      name: organizer,
      app_download_link,
      web_download_link,
      educations,
    } = data;
    this.setState({
      isFetching: false,
      isRegistered: is_registered,
      organizer,
      couponTitle: is_registered ? '' : organizer,
      couponImage: coupon_image,
      appDownloadLink: app_download_link,
      webDownloadLink: web_download_link,
      educations,
    });
  };

  togglePopup = couponTitle => {
    this.setState({
      couponTitle,
    });
  };

  handleSubmitForm = data => {
    submitConferenceCode({
      ...data,
      couponId: this.getCouponIdFromParams(),
      doRegister: true,
    });
  };

  submitFormSuccess = data => {
    this.setState({
      couponTitle: '',
      couponImage: data.image,
      appDownloadLink: data.app_download_link,
      webDownloadLink: data.web_download_link,
      isFetching: false,
      isRegistered: true,
    });
  };

  getComponentToRender = () => {
    const {
      isCouponNotFound,
      isRegistered,
      couponImage,
      isFetching,
      couponTitle,
      educations,
    } = this.state;
    if (isCouponNotFound) {
      return <NotFoundBanner title="Coupon not found" />;
    } else {
      if (isFetching) {
        return <NewsLoader />;
      } else {
        if (isRegistered) {
          return <CouponImage image={couponImage} couponTitle={couponTitle} />;
        } else {
          return (
            couponTitle.length > 0 && (
              <ConferencePopup
                defaultCodeValue={AuthStore.getData('codeValue')}
                togglePopup={() =>
                  goBackHistory(
                    `/genie/conference/${this.props.params.couponId}`
                  )
                }
                handleSubmitForm={this.handleSubmitForm}
                educations={educations}
              />
            )
          );
        }
      }
    }
  };

  render() {
    const {
      isRegistered,
      appDownloadLink,
      webDownloadLink,
      organizer,
    } = this.state;
    const downloadLink = GenieStore.getData('openedFromWeb')
      ? webDownloadLink
      : appDownloadLink;

    const organizerName = organizer === '' ? 'Coupon Code' : organizer;

    return (
      <Fragment>
        <Helmet>
          <meta charSet="utf-8" />
          <title>Curofy Genie Tab</title>
        </Helmet>
        {isMobile.any() &&
          getCouponHeaderComponent(
            organizerName,
            `/genie/conference/${this.props.params.couponId}`
          )}
        <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding coupon-component">
          {isRegistered && (
            <a
              href={downloadLink}
              download={downloadLink}
              className="download-coupon"
            >
              Download Your Delegate Pass
            </a>
          )}
          {this.getComponentToRender()}
        </div>
        <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
          {isLoggedIn() && !isMobile.any() && <Feedback />}
        </div>
      </Fragment>
    );
  }
}

export default CouponCode;

const CouponImage = ({ image, couponTitle }) => (
  <div className="coupon-image-wrapper">
    <img src={image} alt={`Coupon for ${couponTitle}`} />
  </div>
);
