// 将代码转换成AST语法树
const parser = require('@babel/parser');

// 遍历AST语法树
const traverse = require('@babel/traverse').default;

// 将AST语法树转换成代码
const generator = require('@babel/generator').default;

// 
const types = require('@babel/types');

//
const fs = require('fs');
const fileName = 'source.tsx';

// 读取文件
const source = fs.readFileSync(__dirname + '/' + fileName).toString();
// 转换 AST
const ast = parser.parse(source, {
    'plugins': ['typescript', 'jsx']
})
// console.log('--ast---', ast)
// walker 遍历

traverse(ast, {
    // 访问者
    CallExpression(path) {
        const calleeeStr = generator(path.node.callee).code;
        if (['console.log', 'console.error'].includes(calleeeStr)) {
            const { line, column } = path.node.loc.start;
            path.node.arguments.unshift(types.stringLiteral(`${fileName}(${line}, ${column})`))

        }
    }
})

const {code} = generator(ast, {
    sourceMaps: true,
    retainLines: true,
    fileName
});
console.log('---code--', code)