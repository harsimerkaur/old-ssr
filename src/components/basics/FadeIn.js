import React, { useState, useEffect, Children } from 'react';

const FadeIn = ({
  delay = 50,
  transitionDuration = 400,
  className,
  childClassName,
  children,
}) => {
  const [maxIsVisible, setMaxIsVisible] = useState(0);

  useEffect(() => {
    let i = 0;
    const count = Children.count(children);
    const interval = setInterval(() => {
      i += 1;
      if (i > count) {
        clearInterval(interval);
      }
      setMaxIsVisible(i);
    }, delay);
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={className}>
      {Children.map(children, (child, i) => {
        const style = {
          transition: `opacity ${transitionDuration}ms, top ${transitionDuration}ms`,
          position: 'relative',
          top: maxIsVisible > i ? 0 : 20,
          opacity: maxIsVisible > i ? 1 : 0,
        };
        return (
          <div className={childClassName} style={style}>
            {child}
          </div>
        );
      })}
    </div>
  );
};

export default FadeIn;
