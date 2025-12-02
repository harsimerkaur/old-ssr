import React from 'react';
import { useState } from 'react';
import '../../componentscss/dynamicPackageSuit.scss';
import arrow from '../../img/ic-arrow-down-black.svg';
import reachLogo from '../../img/ic-logo-reach.png';
import logoCross from '../../img/ic-logo-cross.png';

export default function DynamicPackageSuit() {
  const imgSrc =
    'https://res.cloudinary.com/roundglass/image/upload/v1600663485/rg/collective/v2/icons/rg_logo_circle.svg';
  const [smallMenuState, setSmallMenuState] = useState(false);
  return (
    <div
      className="menu-container"
      onClick={() => setSmallMenuState(!smallMenuState)}
    >
      <div className="menu-icon-shell">
        <img className="rg-icon-circle mr-2" alt="img-rg-logo" src={imgSrc} />
        <img className="rg-icon-arrow" alt="" src={arrow} />
      </div>
      {smallMenuState ? (
        <div className="menu-list-container">
          <div className="menu-list ">
            <a
              style={{ textDecoration: 'none', color: 'black' }}
              className="package-card row text-capitalize"
              onClick={() => setSmallMenuState(!smallMenuState)}
              href="https://round.glass/reach/"
              target="_blank"
            >
              <div className="menu-list-item">
                <div className="package-image">
                  <img src={reachLogo} className="logo" alt="img-rg-reach" />
                </div>
                <div className="ParagraphHeading">Download the free app</div>
                <div className="ParagraphSubHeading">
                  Download the Reach app now to help you reduce stress, stay
                  calm and sleep better so that you can live more.
                </div>
              </div>
            </a>
            <a
              style={{ textDecoration: 'none', color: 'black' }}
              className="package-card row text-capitalize"
              onClick={() => setSmallMenuState(!smallMenuState)}
              href="https://round.glass/cross/"
              target="_blank"
            >
              <div className="menu-list-item">
                <div className="package-image">
                  <img src={logoCross} className="logo" alt="img-rg-cross" />
                </div>
                <div
                  style={{ margin: '8px 0px 8px 0px' }}
                  className="ParagraphHeading"
                >
                  Explore Cross
                </div>
                <div className="ParagraphSubHeading">
                  Care made simple : A comprehensive practice management
                  platform for every kind of care provider, including holistic
                  wellness practitioners
                </div>
              </div>
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
