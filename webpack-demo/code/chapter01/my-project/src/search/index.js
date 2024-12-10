
'use strict';

import React from 'react';
import ReactDOM from 'react-dom';
import logo from './images/logo.png';
import './search.less';
import '../../common';
import { a } from './treeShaking';
if (false) {
  a();
}
class App extends React.Component {
  render() {
    return <div className="search-text">
      <img src={logo} />
      Hello react 更变内容235555
    </div>
  }
}

ReactDOM.render(
  <App />,
  document.getElementById('app')
);



