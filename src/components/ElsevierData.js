import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { getElsevierData } from '../actions/extras';
import '../componentscss/elsevier.scss';

const LoaderWrapper = styled.div`
  width: 100vw;
`;
const ElsevierData = ({ match }) => {
  const { articleId } = match.params;
  const isMounted = useRef(false);
  const [elsevierContent, setElsevierContent] = useState('');
  const titleAdded = useRef(false);
  let addArticleHeading = false;
  // const [contentLoader, setContentLoader] = useState(true);
  const {
    elsevierArticleHash,
    actionType,
    elsevierArticleErrorMsg,
  } = useSelector(store => store.extrasReducer);

  const dispatch = useDispatch();

  /**
   * Add CSS Class on article title element.
   */
  function changesInOuterSections() {
    var outerSection = document.querySelector(
      '.elsevier-content-wrapper > .c-ckc-section'
    );
    outerSection.classList.add('outer-c-ckc-section');
    outerSection.classList.remove('c-ckc-section');
  }

  /**
   * Handle click event on titles when article title
   * section exists.
   * @param {*} titles
   */
  function bindClickEventInnerSections(titles) {
    for (let i = 0; i < titles.length; i++) {
      titles[i].addEventListener('click', function() {
        if (
          titles[i].parentElement.parentElement.classList &&
          titles[i].parentElement.parentElement.classList.contains('opened')
        ) {
          titles[i].parentElement.parentElement.classList.remove('opened');
        } else {
          titles[i].parentElement.parentElement.classList.add('opened');
        }
      });
    }
  }

  function bindClickEventOuterSections(titles) {
    for (let i = 0; i < titles.length; i++) {
      titles[i].addEventListener('click', function() {
        if (
          titles[i].parentElement.parentElement.classList &&
          titles[i].parentElement.parentElement.classList.contains('opened')
        ) {
          titles[i].parentElement.parentElement.classList.remove('opened');
        } else {
          titles[i].parentElement.parentElement.classList.add('opened');
        }
      });
    }
  }

  function bindClickEventReferenceSection(titles) {
    for (let i = 0; i < titles.length; i++) {
      const titlesParent = titles[i].parentElement;
      titles[i].addEventListener('click', function() {
        if (
          titles[i].parentElement.classList &&
          titles[i].parentElement.classList.contains('opened')
        ) {
          titles[i].parentElement.classList.remove('opened');
        } else {
          titles[i].parentElement.classList.add('opened');
        }
      });
    }
  }

  function addClassOnContainer() {
    let outerMostContainer = document.querySelector('.container-fluid-cover');
    let className = 'elsevier-container-fluid';
    if (outerMostContainer && outerMostContainer.classList) {
      outerMostContainer.classList.add(className);
    }
  }

  function removeClassFromContainer() {
    let outerMostContainer = document.querySelector('.container-fluid-cover');
    let className = 'elsevier-container-fluid';
    if (outerMostContainer && outerMostContainer.classList) {
      outerMostContainer.classList.remove(className);
    }
  }

  /**
   * Add class "opened" on provided DOM element.
   * Match the data inside children node with text INTRODUCTION
   * If true then add class.
   */
  function addClassOpened(firstTitle, addToInternalSection) {
    // fetch data from title of firsts section obtained above.
    const firstTitleData = (((((firstTitle || {})['children'] || [])[0] || {})[
      'childNodes'
    ] || [])[0] || {})['data'];
    if (firstTitleData === 'INTRODUCTION') {
      let firstSection = document.querySelector(
        '.elsevier-content-wrapper > .c-ckc-section'
      );
      if (addToInternalSection) {
        firstSection = document.querySelector(
          '.elsevier-content-wrapper > section.outer-c-ckc-section > div[id*="s0"] > section.c-ckc-section '
        );
      }
      // Add class to section to keep it open on page load.
      if (firstSection) firstSection.classList.add('opened');
    }
  }

  // To Check if there are elements other than
  // sections and title.
  //
  function checkIfMoreContentExistInOuterSection() {
    // This selector will give you object of first wrapper element inside outer section.
    let introSection = document.querySelectorAll(
      '.elsevier-content-wrapper > section.c-ckc-section > div[id*="s0"]'
    );
    let isMoreContent = false;
    introSection[0].childNodes.forEach((val, i) => {
      if (
        val.nodeName.toLowerCase() !== 'section' &&
        val.nodeName.toLowerCase() !== '#text' &&
        !val.classList.contains('c-ckc-section-title')
      ) {
        isMoreContent = true;
      }
    });
    return isMoreContent;
  }

  /**
   * The html inside the outer section other than section elements
   * has to be included in <section> element. Also add title element.
   *
   */
  function wrapContentInSection() {
    let introSection = document.querySelectorAll(
      '.elsevier-content-wrapper > section.c-ckc-section > div[id*="s0"]'
    );

    let extractHTMLContent = '';
    let extractAllSections = '';
    introSection[0].childNodes.forEach((val, i) => {
      if (val.nodeName.toLowerCase() !== 'section') {
        extractHTMLContent = extractHTMLContent + val.outerHTML;
      } else {
        extractAllSections = extractAllSections + val.outerHTML;
      }
    });

    let newHTML = `<div class="c-ckc-section-title" id="hl0000000001-custom">
                  <h2>${elsevierArticleHash[articleId]['title']}</h2>
                  </div>
      <section class='c-ckc-section' id='hl0000001-custom'>
      <div id='s0000000001-custom'>
      ${extractHTMLContent}
      </section>`;

    introSection[0].innerHTML = newHTML + extractAllSections;
  }
  /**
   * Parse Sections of Elsevier content to add or remove CSS classes.
   * @returns
   *
   */
  function parseSections() {
    addClassOnContainer();
    var titles = document.querySelectorAll(
      '.elsevier-content-wrapper > .c-ckc-section > div[id*="s0"] > .c-ckc-section-title'
    );

    // If only one section then include outer section css.
    if (titles.length > 1) {
      titleAdded.current = true;
      setElsevierContent(
        `<section class="c-ckc-section" id="hl0000009" tabindex="-1">
            <div id="s0010" tabindex="-1">
                <div class="c-ckc-section-title" id="hl0000010" tabindex="-1">
                    <h2>${elsevierArticleHash[articleId]['title']}</h2>
                    <h5 class='author-name'>${elsevierArticleHash[articleId]['author']}</h5>
                    <h5 class='editor-name'>${elsevierArticleHash[articleId]['editor']}</h5>
                </div>
                ${elsevierContent}
             </div>
          </section
       `
      );

      return;
    }
    // If there is only one title or section then we need to show that as heading and
    // create tabs for internal titles.
    if (titles.length > 1) {
      addArticleHeading = true;
      // Create object for title of section.
      let firstTitle = document.querySelector(
        '.elsevier-content-wrapper > .c-ckc-section > div[id*="s0"] > .c-ckc-section-title'
      );
      let referenceSectionTitle = document.querySelectorAll(
        '.elsevier-content-wrapper > .c-ckc-bibliography > .c-ckc-section-title'
      );

      addClassOpened(firstTitle, false); // Show introduction in open state.
      bindClickEventOuterSections(titles);
      // Reference section has different CSS classes so we are parsing it separately.
      if (referenceSectionTitle) {
        bindClickEventReferenceSection(referenceSectionTitle);
      }
    } else if (titles.length === 1) {
      if (checkIfMoreContentExistInOuterSection()) {
        wrapContentInSection();
      }

      let internalTitles = document.querySelectorAll(
        '.elsevier-content-wrapper > section.c-ckc-section > div[id*="s0"] > section.c-ckc-section > div[id*="s0"] > .c-ckc-section-title'
      );

      changesInOuterSections();
      addClassOpened(internalTitles[0], true);
      bindClickEventInnerSections(internalTitles);

      // If title is not added programatically then add author name and editor name.
      // When we added title in article html then we added author and editor as well.
      // So for these type of articles author and editor has to be added in this step.
      if (!titleAdded.current) {
        let articleTitle = document.querySelector(
          '.elsevier-content-wrapper > .outer-c-ckc-section > div[id*="s0"] > .c-ckc-section-title'
        );

        articleTitle.innerHTML =
          articleTitle.innerHTML +
          `<h5 class='author-name'>${elsevierArticleHash[articleId]['author']}</h5>
          <h5 class='editor-name'>${elsevierArticleHash[articleId]['editor']}</h5>`;
      }

      // Reference title work.
      let internalReferenceTitle = document.querySelectorAll(
        '.elsevier-content-wrapper > .outer-c-ckc-section > div[id*="s0"] > .c-ckc-bibliography > .c-ckc-section-title'
      );

      if (internalReferenceTitle) {
        bindClickEventReferenceSection(internalReferenceTitle);
      }
    }
  }

  // Start HTML parsing once elsevier content is obtained.
  useEffect(() => {
    if (elsevierContent) {
      parseSections();
    }
  }, [elsevierContent]);

  // Fetch Elsevier content from redux store.
  function getElsevierArticleByHash() {
    const content = (elsevierArticleHash[articleId] || {})['article'];
    if (content && typeof content !== 'undefined') {
      let contentSplit = content.replace(/<style.*?<\/style>/g, '');
      setElsevierContent(contentSplit);
    } else {
      dispatch(getElsevierData({ article_id: articleId }));
    }
  }

  // We are checking component using isMounted useRef,
  // because useEffect hook does not work with SSR.
  if (!isMounted.current) {
    isMounted.current = true;
    if (actionType == 'ELSEVIER_ARTICLE/ERROR') {
      return null;
    }
    // if (document && typeof document !== 'undefined' && document !== undefined) {
    //   addClassOnContainer();
    // }
    getElsevierArticleByHash();
  }

  // Bind to action type for checking if API call is complete
  // in case elsevier article is not already existing in store.
  useEffect(() => {
    if (actionType == 'ELSEVIER_ARTICLE/FETCHED') {
      getElsevierArticleByHash();
    }
    if (actionType == 'ELSEVIER_ARTICLE/ERROR') {
      alert(elsevierArticleErrorMsg);
      return null;
    }
  }, [actionType]);

  useEffect(() => {
    return () => {
      removeClassFromContainer();
    };
  }, []);

  // Create Elsevier HTML.
  function getContentJSX() {
    return (
      <Fragment>
        <div className="col-lg-12 elsevier-header">
          <div className="logo-container">
            {/* <img src="https://s3-ap-southeast-1.amazonaws.com/curofy-media-development/5271805ad3b6c4140aed14173feb4dcb.jpg" />
            <span className="logo-text">ELSERVIER</span> */}
            <img src="https://s3-ap-southeast-1.amazonaws.com/curofy-media-development/2009fa1c1c49dac6021ee85734cbc595.jpg" />
          </div>
        </div>

        <div
          className="col-sm-12 col-lg-8 elsevier-content-wrapper"
          dangerouslySetInnerHTML={{ __html: elsevierContent }}
        ></div>
        <div className="col-lg-12 elsevier-footer">
          <div className="logo-text-container">
            <div className="logo-container">
              <img src="https://s3-ap-southeast-1.amazonaws.com/curofy-media-development/5271805ad3b6c4140aed14173feb4dcb.jpg" />
            </div>

            <div className="footer-text-container">
              <div className="footer-text1">
                Copyright © 2021 Elsevier, except certain content provided by
                third parties
              </div>
              {/* <div className="footer-text2">
                Cookies are used by this site.{' '}
                <span className="footer-link">Cookie Settings</span>
              </div>
              <div className="footer-text3 footer-links">
                <span className="footer-link">Terms and Conditions</span>
                <span className="footer-link">Privacy Policy</span>
                <span className="footer-link">Cookie Notice</span>
                <span className="footer-link">Sitemap</span>
              </div> */}
            </div>
          </div>
          <div className="relx-logo">
            <img src="https://s3-ap-southeast-1.amazonaws.com/curofy-media-development/259a6d42525688160f07f5d03ddbe314.jpg" />
          </div>
        </div>
      </Fragment>
    );
  }
  return (
    <Fragment>
      {/* <div className="container-fluid main-container">
        <div className="row main-container-row"> */}
      {!elsevierContent ? (
        <div className="col-sm-12 col-lg-8 elsevier-content-wrapper">
          <div style={{ textAlign: 'center' }}>
            <div className="lds-ring">
              <div />
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
      ) : (
        getContentJSX()
      )}

      {/* </div>
      </div> */}
    </Fragment>
  );
};

export default ElsevierData;
