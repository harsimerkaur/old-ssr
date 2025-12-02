import React from 'react';

const EConsult = () => {
  const {
    CROSS_BASE_URL_E_CONSULT_LISTING,
    CROSS_BASE_URL,
    CUROFY_URL,
    CROSS_LISTING_HEADERS_CONFIG,
  } = process.env;

  const iframeStyle = {
    width: '100%',
    height: '100%',
  };

  const styleIframeWrapper = {
    height: '100vh',
    width: '100%',
  };

  function iframeLoaded() {
    window.frames[0].postMessage(
      {
        theme: 'green',
        eConsultRedirectUrl: `${CUROFY_URL}/e-consult`,
        apiHeaders: CROSS_LISTING_HEADERS_CONFIG,
        enableWebView: true,
      },
      CROSS_BASE_URL
    );
  }
  return (
    <div style={styleIframeWrapper}>
      <iframe
        onLoad={iframeLoaded}
        style={iframeStyle}
        src={CROSS_BASE_URL_E_CONSULT_LISTING}
        frameBorder="0"
      ></iframe>
    </div>
  );
};

export default EConsult;
