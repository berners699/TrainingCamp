import { str } from './moduleA.js'

console.log('----vite---..', str);
import { createApp, h} from 'vue';
import App from './App.vue'
import './index.css'
// const App = {
//     render() {
//         return h('div', {}, 'Hello, vite! 第三方库')
//     }
// }
createApp(App).mount('#app')

// import React from 'react';
// import ReactDom from 'react-dom';
// function App() {
//     return 'Hello, vite! 第三方库'
// }
// ReactDom.render(<App />, document.getElementById('app'));