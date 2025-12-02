import { Component, createElement } from 'react';

class InfiniteScroller extends Component {
  componentDidMount() {
    this.scrollListener();
    this.attachScrollListener();
  }

  componentDidUpdate() {
    this.attachScrollListener();
  }

  componentWillUnmount() {
    this.detachScrollListener();
    this.detachMousewheelListener();
  }

  detachMousewheelListener = () => {
    const { useWindow, useCapture } = this.props;
    let scrollEl = window;
    if (useWindow === false) {
      scrollEl = this.scrollComponent.parentNode;
    }
    scrollEl.removeEventListener(
      'mousewheel',
      this.mousewheelListener,
      { passive: false },
      useCapture
    );
  };

  detachScrollListener = () => {
    const { useWindow, useCapture } = this.props;
    let scrollEl = window;
    if (useWindow === false) {
      scrollEl = this.getParentElement(this.scrollComponent);
    }
    scrollEl.removeEventListener('scroll', this.scrollListener, useCapture);
    scrollEl.removeEventListener('resize', this.scrollListener, useCapture);
  };

  getParentElement = el => el.parentNode;

  attachScrollListener = () => {
    const { hasMoreData, useWindow, useCapture } = this.props;
    if (!hasMoreData || !this.getParentElement(this.scrollComponent)) {
      return;
    }

    let scrollEl = window;
    if (useWindow === false) {
      scrollEl = this.getParentElement(this.scrollComponent);
    }
    scrollEl.addEventListener(
      'mousewheel',
      this.mousewheelListener,
      { passive: false },
      useCapture
    );
    scrollEl.addEventListener('scroll', this.scrollListener, useCapture);
    scrollEl.addEventListener('resize', this.scrollListener, useCapture);
    // if (initialLoad) {
    //   this.scrollListener();
    // }
  };

  mousewheelListener = e => {
    // Prevents Chrome hangups
    // See: https://stackoverflow.com/questions/47524205/random-high-content-download-time-in-chrome/47684257#47684257
    if (e.deltaY === 1) {
      e.preventDefault();
    }
  };

  scrollListener = () => {
    const { useWindow, isReverse, threshold, loadMore } = this.props;
    const el = this.scrollComponent;
    const scrollEl = window;
    const parentNode = this.getParentElement(el);
    let offset;
    if (useWindow === true) {
      const doc =
        document.documentElement || document.body.parentNode || document.body;
      const scrollTop =
        scrollEl.pageYOffset !== undefined
          ? scrollEl.pageYOffset
          : doc.scrollTop;
      if (isReverse) {
        offset = scrollTop;
      } else {
        offset =
          this.calculateTopPosition(el) +
          (el.offsetHeight - scrollTop - window.innerHeight);
      }
    } else if (isReverse) {
      offset = parentNode.scrollTop;
    } else {
      offset = el.scrollHeight - parentNode.scrollTop - parentNode.clientHeight;
    }
    const { contentLoading = false } = this.props;
    // Here we make sure the element is visible as well as checking the offset
    if (
      offset &&
      offset < Number(threshold) &&
      el.offsetParent !== null &&
      !contentLoading
    ) {
      this.detachScrollListener();
      this.elementOffsetTop += this.elementOffsetTop;
      // Call loadMore after detachScrollListener to allow for non' loadMore functions
      loadMore();
    }
  };

  calculateTopPosition = el => {
    if (!el) {
      return 0;
    }
    return el.offsetTop + this.calculateTopPosition(el.offsetParent);
  };

  render() {
    const {
      children,
      element,
      hasMoreData,
      initialLoad,
      isReverse,
      loader,
      loadMore,
      ref,
      threshold,
      useCapture,
      useWindow,
      contentLoading,
      ...props
    } = this.props;

    props.ref = node => {
      this.scrollComponent = node;
      if (ref) {
        ref(node);
      }
    };

    const childrenArray = [children];
    if (hasMoreData) {
      if (loader) {
        if (isReverse) {
          childrenArray.unshift(loader);
        } else {
          childrenArray.push(loader);
        }
      }
    }

    return createElement(element, props, childrenArray);
  }
}

InfiniteScroller.defaultProps = {
  element: 'div',
  hasMoreData: false,
  initialLoad: true,
  ref: null,
  threshold: 250,
  useWindow: true,
  isReverse: false,
  useCapture: false,
  loader: null,
  contentLoading: false,
};

export default InfiniteScroller;
