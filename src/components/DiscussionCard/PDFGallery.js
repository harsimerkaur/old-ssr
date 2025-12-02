import React from 'react';

function PDFGallery({ media }) {
  let resourceURL = '';
  let resourceImage = '';

  media.forEach(m => {
    m.forEach(cm => {
      if (cm.format === 6) {
        resourceURL = cm.resource_url;
        resourceImage = cm.thumbnail_url;
      }
    });
  });

  return (
    <div
      style={{ textAlign: 'center', position: 'relative' }}
      onClick={e => e.stopPropagation()}
    >
      <a href={resourceURL} target="_blank" rel="noopener noreferrer">
        <div
          style={{
            position: 'absolute',
            top: '67%',
            left: '80%',
            fontSize: '30px',
            color: '#009b86',
          }}
        >
          <i className="fa fa-file-pdf-o" />
        </div>
        <img
          src={resourceImage}
          style={{ height: '360px', width: '100%', objectFit: 'contain' }}
          alt="Curofy Discussion attached PDF Gallery"
        />
      </a>
    </div>
  );
}

export default PDFGallery;
