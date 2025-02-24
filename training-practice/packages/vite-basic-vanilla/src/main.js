import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'
// const worker = new Worker('./worker.js')
import MyWorker from './worker?worker';
const worker = new MyWorker();
console.log('---worker---', worker)
worker.onmessage = function (ev) {
  console.log(ev.data);
}
// vite 中使用 wasm 文件
import init from './math.wasm'
init().then(math => {
  console.log('---wasm--math-add---', math.add(1, 2))
})

// 导入json 
import { text } from './json/data.json'
console.log('--json--', text)
// 导入多个模块
const modules = import.meta.glob('./glob/*');
// console.log('--modules---', modules)
console.log(Object.entries(modules))
Object.entries(modules).forEach(([path, resolve]) => {
  resolve().then(mod => {
    console.log('---glob--', path, mod.default)
  })
})
const modules2 = import.meta.globEager('./glob/*');
Object.entries(modules2).forEach(([path, mod]) => {
  console.log('---globEager--', path, mod.default)
})
document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`

setupCounter(document.querySelector('#counter'))
