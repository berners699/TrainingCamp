'use strict';

import React from 'react';
import ReactDOM from 'react-dom';
import logo from './images/logo.png';
import './search.less';

class App extends React.Component {
  render() {
    return <div className="search-text">
      <img src={logo} />
      Hello react
    </div>
  }
}

ReactDOM.render(
  <App />,
  document.getElementById('app')
);


