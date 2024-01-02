const { resolve } = require("path");

// console.log("Hello => number 1");

// setImmediate(() => {
//   console.log("Running before the timeout => number 3");
// });

// let p = new Promise(function(resolve, reject) {
//     console.log('---完成promise---')
//     setTimeout(()=>{
//         resolve('---执行then---')

//     }, 0)
// })
// p.then((res)=>{
//     console.log('----then---', res)
// })
// setTimeout(() => {
//   console.log("The timeout running last => number 4");
// }, 0);

// process.nextTick(() => {
//   console.log("Running at next tick => number 2");
// });
console.log('My %s has %d ears', 'cat', 2);
console.log('%o', Number);
const oranges = ['orange', 'orange'];
const apples = ['just one apple'];
oranges.forEach(fruit => {
  console.count(fruit);
});
apples.forEach(fruit => {
  console.count(fruit);
});

