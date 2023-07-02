const css = require('css');
const options = { source: 'source.css' };
const obj = css.parse('body { font-size: 12px; }', options);
const ast = JSON.stringify(obj, null, '  ');
console.log('-ast--css---', ast);