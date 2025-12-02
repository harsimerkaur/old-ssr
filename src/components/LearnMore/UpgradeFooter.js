import React from 'react';
import '../../componentscss/upgradeFooter.scss';
import livingLogo from '../../img/logos.svg';
import appStore from '../../img/app-store-badge.svg';
import googlePlay from '../../img/google-play-badge.svg';
import linkedIn from '../../img/icons-social-media-circles-linked-in.svg';
import linkedInHovered from '../../img/icons-social-media-circles-linked-in-hover.svg';
import facebook from '../../img/icons-social-media-circles-facebook.svg';
import facebookHovered from '../../img/icons-social-media-circles-facebook-hover.svg';
import twitter from '../../img/icons-social-media-circles-twitter.svg';
import twitterHovered from '../../img/icons-social-media-circles-twitter-hover.svg';
import youtube from '../../img/ic-youtube-normal.png';
import youtubeHovered from '../../img/ic-youtube-hovered.png';
import instagram from '../../img/ic-instagram-normal.png';
import instagramHovered from '../../img/ic-instagram-hovered.png';

export default function UpgradeFooter() {
  return (
    <footer className="cross-footer col-12 ">
      <div className="container">
        <div className="footer-wrapper">
          <div className="footer-top-left">
            <div style={{ color: '#939597', fontSize: '27px' }}>
              <img
                className="rg-icon-living mr-2"
                src={livingLogo}
                alt="img-rg-logo"
                width="101px"
              />
            </div>
            <div
              className="joy-of-living-para"
              style={{
                marginTop: '16px',
                fontSize: '13px',
                fontFamily: 'Montserrat',
                color: 'rgba(0,0,0,0.6)',
              }}
            >
              Joy of living through Wholistic Wellbeing
            </div>
          </div>
          <div className="footer-top-mid">
            <div
              className="footer-top-mid-sub-container"
              style={{ paddingRight: '36px' }}
            >
              <p className="footer-heading">About Us</p>
              <p className="footer-a-margin">
                <a target="blank" href="https://round.glass/in/about-us/">
                  Our Story
                </a>
              </p>
              <p className="footer-a-margin">
                <a target="blank" href="https://round.glass/in/careers/">
                  Careers
                </a>
              </p>
            </div>
            <div
              className="footer-top-mid-sub-container"
              style={{ paddingRight: '36px' }}
            >
              <p className="footer-heading">Impact</p>
              <p className="footer-a-margin">
                <a target="blank" href="https://sustain.round.glass/">
                  Sustain
                </a>
              </p>
              <p className="footer-a-margin">
                <a target="blank" href="https://sports.round.glass/">
                  Sports
                </a>
              </p>
            </div>
            <div className="footer-top-mid-sub-container">
              <p className="footer-heading">Help</p>
              <p className="footer-a-margin">
                <a target="blank" href="https://faq.round.glass/">
                  FAQ
                </a>
              </p>
              <p className="footer-a-margin">
                <a target="blank" href="https://cross.round.glass/contact-us/">
                  Contact Us
                </a>
              </p>
            </div>
          </div>
          <div className="footer-top-right">
            <p className="footer-heading">Get the free RoundGlass Living App</p>
            <p
              className="free-roundglass-para"
              style={{
                marginTop: '16px',
                fontSize: '13px',
                fontFamily: 'ProximaNova',
                color: 'rgba(0,0,0,0.6)',
              }}
            >
              Happiness, Harmony, Health and Growth, personalized just for you.
            </p>
            <div className=" footer-logo-container pt-4 pb-12">
              <a
                className="button"
                rel="dofollow"
                href="https://apps.apple.com/in/app/roundglass-reach/id1418440378"
                target="_blank"
              >
                <img src={appStore} />
              </a>
              <a
                className="button"
                rel="dofollow"
                href="https://play.google.com/store/apps/details?id=glass.round.reach"
                target="_blank"
              >
                <img className="ml-2" src={googlePlay} alt="" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="copyright-container px-4">
            &copy; {new Date().getFullYear()} RoundGlass. All rights reserved.
          </div>
          <div className="social-icon-container mb-9">
            <ul className="social-list">
              <li className="social-list-item policy-list-item__name mr-4">
                <a
                  className="policy-list__contact"
                  href="https://www.linkedin.com/company/roundglass/"
                  target="__blank"
                >
                  <div className="social-link-container">
                    <img
                      src={linkedIn}
                      height="100%"
                      width="100%"
                      className="normal"
                      alt="icon-linked-in"
                    />
                    <img
                      src={linkedInHovered}
                      height="100%"
                      width="100%"
                      className="hovered"
                      alt="icon-linked-in-hover"
                    />
                  </div>
                </a>
              </li>
              <li className="social-list-item policy-list-item__name mr-4">
                <a
                  target="__blank"
                  href="https://www.facebook.com/RoundGlassGlobal/"
                  className="policy-list__cookie"
                >
                  <div className="social-link-container">
                    <img
                      src={facebook}
                      height="100%"
                      width="100%"
                      className="normal"
                      alt="icon-fb"
                    />
                    <img
                      src={facebookHovered}
                      height="100%"
                      width="100%"
                      className="hovered"
                      alt="icon-fb-hovered"
                    />
                  </div>
                </a>
              </li>
              <li className="social-list-item policy-list-item__name mr-4">
                <a
                  target="__blank"
                  href="https://www.youtube.com/channel/UCsc3U-3MNgTjHVk7P42YFyg"
                  className="policy-list__cookie"
                >
                  <div className="social-link-container">
                    <img
                      src={youtube}
                      height="100%"
                      width="100%"
                      className="normal"
                    />
                    <img
                      src={youtubeHovered}
                      height="100%"
                      width="100%"
                      className="hovered"
                    />
                  </div>
                </a>
              </li>
              <li className="social-list-item policy-list-item__name mr-4">
                <a
                  target="__blank"
                  href="https://www.instagram.com/round.glass/"
                  className="policy-list__cookie"
                >
                  <div className="social-link-container">
                    <img
                      src={instagram}
                      height="100%"
                      width="100%"
                      className="normal"
                    />
                    <img
                      src={instagramHovered}
                      height="100%"
                      width="100%"
                      className="hovered"
                    />
                  </div>
                </a>
              </li>
              <li className="social-list-item policy-list-item__name mr-4">
                <a
                  href="https://twitter.com/RoundGlass_"
                  target="__blank"
                  className="policy-list__privacy"
                >
                  <div className="social-link-container">
                    <img
                      src={twitter}
                      height="100%"
                      width="100%"
                      className="normal"
                      alt="icon-twitter"
                    />
                    <img
                      src={twitterHovered}
                      height="100%"
                      width="100%"
                      className="hovered"
                      alt="icon-twitter-hovered"
                    />
                  </div>
                </a>
              </li>
            </ul>
          </div>
          <div className="policy-container mb-4 justify-content-left">
            <ul className="policy-list ">
              <li className="policy-list-item policy-list-item__name">
                <a
                  style={{ color: '#706f6f', marginRight: '24px' }}
                  className="policy-list__privacy"
                  href="https://round.glass/reach/privacy-policy/"
                  target="__blank"
                >
                  Privacy Policy
                </a>
              </li>
              <li className="policy-list-item policy-list-item__name">
                <a
                  style={{ color: '#706f6f' }}
                  className="policy-list__terms"
                  href="https://round.glass/reach/terms-of-use/"
                  target="__blank"
                >
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
