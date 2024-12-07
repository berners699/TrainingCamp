'use strict';

import React from 'react';
import ReactDOM from 'react-dom';
import './search.less';

class App extends React.Component {
  render() {
    return <div className="search-text">Hello react</div>
  }
}

ReactDOM.render(
  <App />,
  document.getElementById('app')
);


