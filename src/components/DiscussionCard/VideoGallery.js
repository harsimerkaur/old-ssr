import React from 'react';
import '../../componentcss/video-gallery.css';

function VideoGallery({ media }) {
  let resourceURL = '';
  let placeholderUrl = '';
  let youtube = false;
  media.forEach(m => {
    m.forEach(cm => {
      placeholderUrl = cm.placeholder_url;
      if (cm.format === 4) {
        resourceURL = cm.resource_url;
      } else if (cm.format === 1) {
        youtube = true;
        resourceURL = cm.resource_url;
      }

      if (resourceURL.includes('youtu.be')) {
        resourceURL = resourceURL.replace('youtu.be', 'youtube.com/embed');
      } else {
        resourceURL = resourceURL.replace('watch?v=', 'embed/');
      }
    });
  });

  return (
    <div className="video-gallery" onClick={e => e.stopPropagation()}>
      <video poster={placeholderUrl} width="100%" height="320px" controls>
        <source src={resourceURL} type="video/mp4" />
      </video>
    </div>
  );

  // return (
  //   <div className="video-gallery" onClick={e => e.stopPropagation()}>
  //     {youtube ? (
  //       <embed src={resourceURL} width="100%" height="320px" allowFullScreen />
  //     ) : (
  //       <video width="100%" height="320px" controls>
  //         <source src={resourceURL} type="video/mp4" />
  //       </video>
  //     )}
  //   </div>
  // );
}

export default VideoGallery;
