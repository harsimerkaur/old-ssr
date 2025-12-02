import React, { useState, useEffect, Fragment } from 'react';
import { useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { CSSTransition } from 'react-transition-group';
import CrossIcon from '../CrossIcon';
import { fixPage } from '../../helpers/helperFunctions';
import '../../componentcss/modal.css';

const Modal = ({
  isShown,
  hide,
  options,
  headerJSX,
  children,
  wrapperClassName = '',
}) => {
  function handleOverlayClicked(e) {
    e.stopPropagation();
    if (e.target.className !== 'modal-wrapper') {
      return;
    }
    if (options === undefined) {
      hide();
    } else {
      if (options.overlayClose !== false) {
        hide();
      }
      if (options.onOverlayClicked) {
        options.onOverlayClicked();
      }
    }
  }

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <CSSTransition
      in={isShown}
      timeout={150}
      classNames="my-node"
      unmountOnExit
    >
      <Fragment>
        <div className="modal-overlay" />
        <div
          className="modal-wrapper"
          aria-modal
          aria-hidden
          tabIndex={-1}
          role="dialog"
          onClick={handleOverlayClicked}
        >
          <div className={`modal ${wrapperClassName}`}>
            <div className="modal-content">
              {options && options.closeButton === false ? null : (
                <div
                  className={`modal-header 
                  ${
                    options && options.transparentHeader
                      ? 'transparent-header'
                      : ''
                  }`}
                >
                  {headerJSX !== null && headerJSX}
                  <button
                    type="button"
                    className="modal-close-button"
                    data-dismiss="modal"
                    aria-label="Close"
                    onClick={hide}
                  >
                    <CrossIcon />
                  </button>
                </div>
              )}
              <div className="modal-body">{children}</div>
            </div>
          </div>
        </div>
      </Fragment>
    </CSSTransition>,
    document.body
  );
};

export default Modal;

export const useModal = options => {
  const [hasToggledBefore, setHasToggledBefore] = useState(false);
  const [isShown, setIsShown] = useState(false);
  const { pathname } = useLocation();

  function toggle() {
    // document.querySelector('html').style.overflow = isShown ? 'auto' : 'hidden';
    setIsShown(!isShown);
    setHasToggledBefore(true);
  }

  function handleKeyDown(event) {
    if (options === undefined && event.keyCode === 27) {
      toggle();
    }
    if (
      options !== undefined &&
      options.keyboardClose === true &&
      event.keyCode === 27
    ) {
      toggle();
    }
    if (options !== undefined && options.onEscapeKeyDown) {
      options.onEscapeKeyDown();
      toggle();
    }
  }

  useEffect(() => {
    return () => {
      fixPage(false);
    };
  }, [pathname]);

  useEffect(() => {
    if (isShown) {
      options && options.onShow && options.onShow();
      document.addEventListener('keydown', handleKeyDown);
      document.body.classList.add('modal-open');
      fixPage(true);
    }
    if (!isShown && hasToggledBefore) {
      options && options.onHide && options.onHide();
      document.body.classList.remove('modal-open');
      fixPage(false);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isShown]);

  return [
    {
      isShown,
      hide: toggle,
      options,
    },
    toggle,
  ];
};
