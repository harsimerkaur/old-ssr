import React, { Component } from 'react';

let lineHeight = 0;
let element = null;
let watch = true;
let start = 0;
let middle = 0;
let end = 0;
// If window is undefined it means the code is executed server-side
const ssr = typeof window === 'undefined';

class ClampLines extends Component {
  static defaultProps = {
    lines: 3,
    ellipsis: '...',
    buttons: false,
    moreText: '',
    lessText: '',
    delay: 300,
    innerElement: 'div',
    stopPropagation: true,
  };

  state = {
    expanded: true,
    noClamp: false,
    text: this.props.text.substring(0, 20),
  };

  componentDidMount() {
    if (this.props.text && !ssr) {
      lineHeight = element.clientHeight + 1;
      this.clampLines();
      if (watch) {
        window.addEventListener('resize', this.debounced);
      }
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.text !== this.props.text) {
      this.clampLines();
    }
  }

  componentWillUnmount() {
    if (!ssr) {
      window.removeEventListener('resize', this.debounced);
    }
  }

  debounced = () => {
    this.debounce(this.action, this.props.delay);
  };

  debounce(func, wait, immediate) {
    let timeout;

    return () => {
      let context = this,
        args = arguments;
      let later = () => {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      let callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) {
        func.apply(context, args);
      }
    };
  }

  action = () => {
    if (watch) {
      this.setState({
        noClamp: false,
        expanded: !this.state.expanded,
      });
      this.clampLines();
    }
  };

  clampLines() {
    if (!element) {
      return;
    }

    this.setState({
      text: '',
    });

    const maxHeight = lineHeight * this.props.lines + 1;

    start = 0;
    middle = 0;
    end = this.props.text.length;

    while (start <= end) {
      middle = Math.floor((start + end) / 2);
      element.innerText = this.props.text.slice(0, middle);
      if (middle === this.props.text.length) {
        this.setState({
          text: this.props.text,
          noClamp: true,
        });
        return;
      }

      this.moveMarkers(maxHeight);
    }
    const trimmedText =
      this.props.text.slice(0, middle - 5) + this.getEllipsis();

    element.innerText = trimmedText;
    this.setState({
      text: trimmedText,
    });
  }

  moveMarkers(maxHeight) {
    if (element.clientHeight <= maxHeight) {
      start = middle + 1;
    } else {
      end = middle - 1;
    }
  }

  getClassName() {
    const className = this.props.className || '';
    return `clamp-lines ${className}`;
  }

  getEllipsis() {
    return watch && !this.state.noClamp ? this.props.ellipsis : '';
  }

  getButton() {
    if (this.state.noClamp || !this.props.buttons) {
      return;
    }

    const buttonText = watch ? this.props.moreText : this.props.lessText;

    return (
      <button
        className="clamp-lines__button"
        onClick={this.clickHandler}
        aria-controls={`clamped-content-${this.props.id}`}
        aria-expanded={!this.state.expanded}
      >
        {buttonText}
      </button>
    );
  }

  clickHandler = e => {
    const { stopPropagation } = this.props;

    e.preventDefault();
    if (stopPropagation) {
      e.stopPropagation();
    }

    watch = !watch;

    if (watch) {
      this.clampLines();
    } else {
      this.setState({
        text: this.props.text,
      });
    }

    this.setState({ expanded: !this.state.expanded });
  };

  render() {
    if (!this.props.text) {
      return null;
    }

    const innerClampElement = React.createElement(
      this.props.innerElement,
      {
        ref: e => {
          element = e;
        },
        id: `clamped-content-${this.props.id}`,
        'aria-hidden': this.state.expanded,
      },
      this.state.text
    );

    return (
      <div className={this.getClassName()}>
        {innerClampElement}
        {this.getButton()}
      </div>
    );
  }
}

export default ClampLines;
