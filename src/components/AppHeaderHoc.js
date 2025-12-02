import React, { Component } from 'react';
import { goBackHistory } from '../actions/extras';
import isMobile from '../actions/VerifyMobileAction';
import '../componentcss/appheader.css';

export default function withAppHeader(
  headerClassName,
  headerTitle,
  dataStore,
  fetchEvent,
  customWebRoute = '/',
  shouldReplaceRoute = false,
  shouldRouteToWeb = false
) {
  return class extends Component {
    state = {
      openedFromWeb: dataStore.getData('openedFromWeb'),
    };

    componentDidMount() {
      dataStore.addChangeListener(fetchEvent, this.changeBackEvent);
      if (isMobile.any()) {
        const mainElement = document.querySelector('main');
        if (mainElement !== null) {
          mainElement.style.marginTop = '0';
        }
        const appHeaderHeight = this.appHeader.getBoundingClientRect().height;
        this.appHeader.nextElementSibling.style.marginTop = `${appHeaderHeight +
          12}px`;
      }
    }

    componentWillUnmount() {
      dataStore.removeChangeListener(fetchEvent, this.changeBackEvent);
    }

    changeBackEvent = () => {
      const openedFromWeb = dataStore.getData('openedFromWeb');
      if (this.state.openedFromWeb !== openedFromWeb) {
        this.setState({
          openedFromWeb,
        });
      }
    };

    render() {
      return (
        <div
          className="app-header-fixed"
          ref={ref => {
            this.appHeader = ref;
          }}
        >
          <div className="app-header">
            {shouldRouteToWeb || this.state.openedFromWeb ? (
              <div
                className="app-header-arrow-container"
                onClick={() =>
                  goBackHistory(customWebRoute, shouldReplaceRoute)
                }
              >
                <div className="arrow-left" />
              </div>
            ) : (
              <a className="app-header-arrow-container" href="route://close">
                <div className="arrow-left" />
              </a>
            )}
            <div className="app-header-text-container">
              <p className={headerClassName}>{headerTitle}</p>
            </div>
          </div>
        </div>
      );
    }
  };
}
