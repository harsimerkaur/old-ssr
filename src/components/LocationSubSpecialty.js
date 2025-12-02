import React from 'react';
import '../componentcss/locationsubspecialty.css';

class LocationSubSpecialty extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      listVisible: false,
    };
    this.showlist = this.showlist.bind(this);
    this.hidelist = this.hidelist.bind(this);
    this.select = this.select.bind(this);
  }

  componentDidMount() {
    document.addEventListener('click', this.hidelist);
  }
  componentWillUnmount() {
    document.removeEventListener('click', this.hidelist);
  }

  select(item, event) {
    event.preventDefault();
    event.stopPropagation();
    this.props.sublistFallback(item.name, item.id);
    this.setState({ listVisible: false });
  }

  showlist(event) {
    event.stopPropagation();
    event.nativeEvent.stopImmediatePropagation();
    this.setState({ listVisible: true });
    document.addEventListener('click', this.hidelist);
  }

  hidelist(event) {
    event.stopPropagation();
    this.setState({ listVisible: false });
    document.removeEventListener('click', this.hide);
  }

  render() {
    const that = this;
    return (
      <div style={{ width: 100 + '%' }}>
        <div className="sub-specialty-continer" onClick={that.showlist}>
          <p style={{ margin: 0 + 'px' }}>{this.props.sublist.name}</p>
        </div>

        {this.state.listVisible ? (
          <div className="loction-sub-specilty-outer">
            <div className="dropdown-list">
              <div className="loction-sub-specilty-innter">
                {this.props.sublist.sub_filters.map(function(list) {
                  return (
                    <div
                      className="tag-container"
                      onClick={that.select.bind(this, list)}
                      key={list.id}
                    >
                      <div className="tag-name-container">{list.name}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          false
        )}
      </div>
    );
  }
}

export default LocationSubSpecialty;
