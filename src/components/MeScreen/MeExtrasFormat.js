import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import '../../componentcss/meextrasformat.css';

const MeExtrasFormat = ({ wrapperClassNames, title, children }) => {
  return (
    <div className={`me-extras-format ${wrapperClassNames}`}>
      {title.length > 0 && <div className="format-title">{title}</div>}
      {children.map(child => {
        const {
          linked = '',
          displayText,
          onClick = () => {},
          displayIcon,
          displayTitle = '',
          customComponent = null,
        } = child;
        const displayedWrapper = (
          <Fragment>
            <div className="format-icon">{displayIcon}</div>
            <div className="format-display-data">
              {displayTitle.length > 0 && (
                <div className="format-sub-title">{displayTitle}</div>
              )}
              <div className="format-text">{displayText}</div>
            </div>
          </Fragment>
        );
        if (customComponent === null) {
          const WrapperComponent = linked.length > 0 ? Link : 'div';
          return (
            <WrapperComponent
              to={linked}
              key={displayText}
              className="format-data"
              onClick={onClick}
            >
              {displayedWrapper}
            </WrapperComponent>
          );
        }
        return (
          <Fragment key={displayText}>
            {customComponent(displayedWrapper)}
          </Fragment>
        );
      })}
    </div>
  );
};

MeExtrasFormat.defaultProps = {
  wrapperClassNames: '',
  title: '',
};

export default MeExtrasFormat;
