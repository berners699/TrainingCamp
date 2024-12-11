
'use strict';

const React = require('react');
const logo = require('./images/logo.png');
require('./search.less');
require('../../common');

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
      <img src={logo} onClick={ this.loadComponent.bind(this)}/>
      Hello react 更变内容235555
    </div>
  }
}

module.exports = <App />;
