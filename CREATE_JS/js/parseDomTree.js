const {start, setEmitCallback} = require('./domAnalyze');

const html = `<html lang="en">
<head>
    <title>Document</title>
    <style>

    </style>
</head>
<body>
    <div id="id" class="classname">app 112233</div>
</body>
</html>`

setEmitCallback(token => {
    if (!token.isClose) {
        const element = {
            type: 'element',
            tagName: token.tagName,
            attributes: token.attributes,
            children: []
        };
        stack[stack.length - 1].children.push(element);
        stack.push(element)
    } else {
        if (stack[stack.length - 1].tagName !== token.tagName) {
            console.error('tag missing match')
        }
        stack.pop();
    }
})

let current = start;
const stack = [{type: 'document',children: []}];
for(let c of html) {
    //console.log(c, current.name)
    current = current(c);
}
console.log('----stack---', JSON.stringify(stack, null, 2));

// 作业增加文本节点
