import './style.css';
import './add.less';
import './saindex.scss';
import '../babel.js';
import addContent from './add-content.js';
import Greeter from './example.ts';
import headerHtml from './header.html';
import handlebarTemplate from './content.handlebars';
import avatarImage from './images/down.png'
const add = require('./calculator.js').add;
console.log('----index.js--add--')
document.write('My first Webpack app.<br />')
import('./next-page');
addContent();
const sum = add(2, 3);
document.write('sum:', sum, '<br />');
const moduleName = require('./calculator.js').name;
console.log('end');

let greeter = new Greeter("TS1");
document.write(greeter.greet());
document.write(headerHtml)
const div = document.createElement('div');
div.innerHTML = handlebarTemplate({title: 'Handlebars', body: 'Handlebars is a simple templating language.'});
document.body.appendChild(div);
console.log(avatarImage)

const dsBridge = require("dsbridge");
console.log('-----dsBridge--------', dsBridge);
