import React, { Component } from 'react';
import Header from './Header';
import Footer from './Footer';
import { Mixpanel } from '../mixpanel';
import '../componentcss/pagenotfound.css';
import TrendingDiseasesCard from './TrendingDiseases/TrendingDiseasesCard';

class PageNotFound extends Component {
  componentDidMount() {
    Mixpanel.track('PageNotFound', {
      action: 'shown',
    });
  }

  render() {
    const { message, trendingDiseases } = this.props;
    return (
      <div>
        <Header />
        <div className="row nopadding">
          <div className="col-xs-12 col-sm-12 nopadding">
            <div className="page-content clearfix">
              <div className="page-content-wrapper">
                <div className="header-top">
                  <h1 className="header-top-text">{message}</h1>
                </div>
                <div className="subtext-wrapper">
                  <p className="subtext">Please visit to our home page.</p>
                </div>
                <div className="gotocurofy-wrapper">
                  <a className="color_green_bold" href="https://curofy.com">
                    GO TO CUROFY.COM{' '}
                    <i className="fa fa-long-arrow-right padding_left_20"></i>
                  </a>
                </div>
                <div className="page-not-found-diseases col-lg-6 col-sm-8 col-md-8">
                  <TrendingDiseasesCard
                    sourceType="Disease-404"
                    trendingDiseases={trendingDiseases}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
}

PageNotFound.displayName = 'PageNotFound';
PageNotFound.defaultProps = {
  message: 'Sorry, we couldn’t find that page',
  dieasePage: false,
  trendingDiseases: [],
};
export default PageNotFound;
