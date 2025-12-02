import React, { useState, useEffect, useRef } from 'react';
import MultiShare from '../icons/MultiShare';
import '../../componentcss/multisharemenu.css';

function useMenuSettings(initialValue) {
  const [openMenu, setOpenMenu] = useState(initialValue);
  const componentRef = useRef(null);
  function hideMenu(e) {
    if (!componentRef.current.contains(e.target)) {
      setOpenMenu(false);
    }
  }
  useEffect(() => {
    document.addEventListener('click', hideMenu);
    return () => {
      document.removeEventListener('click', hideMenu);
    };
  }, []);
  return [openMenu, setOpenMenu, componentRef];
}

const MultiShareMenu = ({
  className = '',
  direction = 'top',
  handleShareClick = () => {},
  whatsapp = {},
  facebook = {},
  linkedin = {},
  twitter = {},
}) => {
  const [openMenu, setOpenMenu, componentRef] = useMenuSettings(false);

  function handleSocialMediaShare(e) {
    setOpenMenu(false);
    handleShareClick(e);
  }

  return (
    <div
      className={`${className} to-${direction} multi-share-container`}
      ref={componentRef}
    >
      <button type="button" onClick={() => setOpenMenu(!openMenu)}>
        <MultiShare />
        Share
      </button>
      <div
        className={`multi-share-menu ${
          openMenu ? 'share-menu-active' : 'share-menu-inactive'
        }`}
      >
        {Object.keys(whatsapp).length > 0 && (
          <a
            href={`https://api.whatsapp.com/send?text=${whatsapp.text}`}
            target="_blank"
            data-text={whatsapp.text}
            data-action="share/whatsapp/share"
            rel="noopener noreferrer"
            data-platform="whatsapp"
            onClick={handleSocialMediaShare}
          >
            Whatsapp
          </a>
        )}
        {Object.keys(facebook).length > 0 && (
          <a
            href={`https://www.facebook.com/sharer.php?u=${facebook.url}`}
            target="_blank"
            rel="noopener noreferrer"
            data-platform="facebook"
            onClick={handleSocialMediaShare}
          >
            Facebook
          </a>
        )}
        {Object.keys(linkedin).length > 0 && (
          <a
            href={`https://www.linkedin.com/shareArticle?mini=true&url=${linkedin.url}`}
            target="_blank"
            rel="noopener noreferrer"
            data-platform="linkedin"
            onClick={handleSocialMediaShare}
          >
            LinkedIn
          </a>
        )}
        {Object.keys(twitter).length > 0 && (
          <a
            href={`https://twitter.com/intent/tweet?url=${twitter.url}`}
            target="_blank"
            rel="noopener noreferrer"
            data-platform="twitter"
            onClick={handleSocialMediaShare}
          >
            Twitter
          </a>
        )}
      </div>
    </div>
  );
};

export default MultiShareMenu;
