import { getAPIHost } from '../helpers/helperFunctions';

function getPathForFile({ publicPath }) {
  return publicPath;
}

function getStyles(styles) {
  let bundle = '';
  const stylesArray = styles.map(style => {
    if (style.file.endsWith('bundle.css')) {
      bundle = `<link rel="preload" href="${getPathForFile(
        style
      )}" as="style" />`;
    }
    return `<link type="text/css" crossorigin href="${getPathForFile(
      style
    )}" rel="stylesheet"></link>`;
  });
  return bundle + stylesArray.join('\n');
}

function getScripts(components, request) {
  const { query: queryObject } = request;
  const projectCanonnicalAddr = getAPIHost();
  const isGooglebotUserAgent = !!request.headers['user-agent'].match(
    /Googlebot/
  );
  const isBingBotUserAgent = !!request.headers['user-agent'].match(/Bingbot/);
  const isYahooUserAgent = !!request.headers['user-agent'].match(/Slurp/);
  const isDuckduckBotUserAgent = !!request.headers['user-agent'].match(
    /DuckDuckBot/
  );

  if (
    ('q' in queryObject &&
      queryObject.q.indexOf('cache') === 0 &&
      queryObject.q.indexOf(projectCanonnicalAddr) > -1) ||
    isGooglebotUserAgent ||
    isBingBotUserAgent ||
    isYahooUserAgent ||
    isDuckduckBotUserAgent
  ) {
    return '';
  }
  return components
    .map(
      script =>
        `<script type="text/javascript" crossorigin src="${getPathForFile(
          script
        )}"></script>`
    )
    .join('\n');
}

function getManifestFile(manifest) {
  if (manifest.length > 0) {
    return `<link rel="manifest" href="${manifest}"></link>`;
  }
}

function getStaticPathForFiles(tagVersion, staticBase, environment) {
  const additionToUrl = environment === 'development' ? '' : `${tagVersion}/`;
  return `${staticBase}${additionToUrl}static/`;
}

function getHTML(
  helmet,
  content,
  styledComponents,
  stringifiedStore,
  components,
  styles,
  tagVersion,
  request
) {
  const { FB_APP_ID, STATIC_PATH, NODE_ENV, MANIFEST_FILE } = process.env;

  const filesPath = getStaticPathForFiles(tagVersion, STATIC_PATH, NODE_ENV);

  return `
    <!DOCTYPE html>
    <html lang="en" dir="ltr">
      <head>
        <meta charset="UTF-8">
        <!-- Google Tag Manager -->
        <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-T65ZR5M');</script>
        <!-- End Google Tag Manager -->
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <link href="${filesPath}" rel="dns-prefetch" />
        ${helmet.title.toString()}
        ${helmet.meta.toString()}
        ${helmet.link.toString()}
        ${helmet.script.toString()}
        <link href="https://media.curofy.com" rel="dns-prefetch" />
        ${styledComponents}
        <link rel="shortcut icon" type="image/png" href="./favicon">
        <link rel="apple-touch-icon" href="./appletouchicon">
        <meta name="theme-color" content="#009b86">
        <link rel="preload" href="${filesPath}assets/ProximaNovaRegular.woff2" as="font" type="font/woff2" crossorigin>
        <link rel="preload" href="${filesPath}assets/ProximaNovaSemibold.woff2" as="font" type="font/woff2" crossorigin>
        <meta name="google-site-verification" content="K3ONHp2weM7x_xUjCsmuCLu_AiFqsWxAkcwWSQ7Jo5Y"/>
        <meta name="msvalidate.01" content="13AF342EA97286F6268D93FBAE16A6F0"/>
        <meta name="msapplication-navbutton-color" content="#009b86"></meta>
        <meta name="apple-mobile-web-app-status-bar-style" content="#009b86"></meta>
        ${getManifestFile(MANIFEST_FILE)}
        <!-- Windows Phone -->
        <meta name="msapplication-navbutton-color" content="#009b86">
        <!-- iOS Safari -->
        <meta name="apple-mobile-web-app-status-bar-style" content="#009b86">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1">
        
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
        ></link>
        ${getStyles(styles)}
        <script>window.__PRELOADED_STATE__ = ${stringifiedStore}</script>
        <noscript><img height="1" width="1" style="display:none"
                    src="https://www.facebook.com/tr?id=884731081586233&ev=PageView&noscript=1"/></noscript>

        <script async src="https://connect.facebook.net/en_US/all.js"></script>
        <script type="text/javascript">
          window.fbAsyncInit = function() {
            window.FB.init({
              appId: '${FB_APP_ID}',
              cookie: true,
              xfbml: true,
              version: 'v3.2',
            });
          };
        </script>
        <script src=”https://polyfill.io/v3/polyfill.min.js?features=Promise" nomodule></script>
      </head>
      <body>
        <!-- Google Tag Manager (noscript) -->
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T65ZR5M"
        height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
        <!-- End Google Tag Manager (noscript) -->
        <div id="root">${content}</div>
        <div id="fb-root"></div>
        ${getScripts(components, request)}
        <script type="application/ld+json">
          {
            "@context": "http://schema.org",
            "@type": "Organization",
            "name": "Curofy",
            "description": "Curofy helps Doctors to Diagnose better, and Cure faster. Over 350,000 doctors are actively discussing real life cases every day on Curofy. Get latest medical updates, medical news, and browse medical jobs.",
            "url": "https://www.curofy.com",
            "logo": "https://media.curofy.com/ic_logo_cross_landscape_positive.svg",
            "foundingDate": "2014",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "103, Time Tower",
              "addressLocality": "Mehrauli-Gurgaon Rd, Sector 28",
              "addressRegion": "Gurgaon",
              "postalCode": "122002",
              "addressCountry": "INDIA"
            },
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+91 83416 03559",
                "contactType": "Customer Service (Call Center)",
                "email": "curofy.support@round.glass"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/curofy",
              "https://twitter.com/curofy",
              "https://www.linkedin.com/company/curofy",
              "https://www.youtube.com/channel/UCX9W4OjgSP5Xv6dEnM6TC2Q"
            ]
          }
        </script>
        <script type="application/ld+json">
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "url": "https://curofy.com",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://curofy.com/doctor_search?query={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }
        </script>
      </body>
    </html>
  `;
}

export default getHTML;
