import React, { useRef, useEffect } from 'react';

const Editor = props => {
  const editorRef = useRef(null);
  useEffect(() => {
    editorRef.current.focus();
  }, []);
  return <div ref={editorRef} {...props} contentEditable />;
};

export default Editor;
