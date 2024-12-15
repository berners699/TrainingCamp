
'use strict';
import 'babel-polyfill';
import React from 'react';
import ReactDOM from 'react-dom';
import logo from './images/logo.png';
import './search.less';
import '../../common';
import bg from './images/big.jpg';
import { a } from './treeShaking';
if (false) {
  a();
}
class App extends React.Component {
  constructor() {
    super(...arguments);
    this.state = {
      Text: null
    }
  }
  loadComponent() {
    import('./text.js').then(res => {
      this.setState({
        Text: res.default
      })
    })
  }
  render() {
    const { Text } = this.state
    return <div className="search-text">
      {
        Text ? <Text /> : null
      }
      <img src={bg}/>
      <img src={logo} onClick={ this.loadComponent.bind(this)}/>
    </div>
  }
}

ReactDOM.render(
  <App />,
  document.getElementById('app')
);



