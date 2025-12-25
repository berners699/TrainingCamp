for(var i=0; i<10; i++) {
    console.log(i)
}

console.log('hello world')

let a = 2;
const b = 3;
(()=> {
    console.log(a + b)
})
for(let c=0; c<10; c++) {
    setTimeout(()=>{
        console.log(c)
    }, 100)
}