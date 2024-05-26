const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser'); // 解析语法树，将代码解析成抽象语法树
const traverse = require('@babel/traverse').default;// 遍历语法树，对抽象语法树进行遍历
const babel = require('@babel/core'); // 编译语法树，将抽象语法树编译成代码

/***
 * 分析单独模块
 * @param {*} file
 * 
*/
function getModuleInfo(file) {
    
    // TODO ES6 => ES5
    // 读取文件
    const body = fs.readFileSync(file, 'utf-8');
    // console.log('--body:---', body)
    // TODO 有哪些 Import
    // 转化 AST 语法树
    // 代码字符串 => 对象 => 对象遍历解析
    // 编译过程 parese -> traverse -> generate
    const ast = parser.parse(body, {
        sourceType: 'module' // esm 模块
    });
    //console.log(ast)
    const deps = {};
    traverse(ast, {
        // 遍历语法树
        ImportDeclaration({ node }) {
            const dirname = path.dirname(file);
            const abspath = './' + path.join(dirname, node.source.value);
            //console.log(abspath)
            deps[node.source.value] = abspath;
        }
    });

    // ES6 -> ES5
    const { code } = babel.transformFromAst(ast, null, {
        presets: ['@babel/preset-env']
    });

    const moduleInfo = {file, deps, code};
    return moduleInfo;
};
//const info = getModuleInfo('./src/index.js');
// console.log('0---info----', info)
// 1. 读取入口文件, 将入口文件的所有依赖全部分析完，建立出一张依赖图
/**
 * 解析模块
*/
function parseModules(file) {
    const entry = getModuleInfo(file)
    const temp = [entry];
    const depsGragh = {};
    getDeps(temp, entry);
    temp.forEach((item) => {
        depsGragh[item.file] = {
            deps: item.deps,
            code: item.code
        };
    });
    return depsGragh;
}
/**
 * 获取依赖
*/
function getDeps(temp, {deps}) {
    Object.keys(deps).forEach((item) => {
        const file = deps[item];
        const moduleInfo = getModuleInfo(file);
        temp.push(moduleInfo)
        getDeps(temp, moduleInfo)
    })
}

// const content = parseModules('./src/index.js');
// console.log(content);

function bundle(file) {
    const depsGraph = JSON.stringify(parseModules(file));
    return `(function (graph) {
        function require(file) {
            function absRequire(relPath) {
                return require(graph[file].deps[relPath])
            }
            var exports = {};
            (function (require,exports,code) {
                eval(code)
            })(absRequire,exports,graph[file].code)
            return exports
        }
        require('${file}')
    })(${depsGraph})`;
}
const content = bundle('./src/index.js');
// console.log(content);
!fs.existsSync('./dist') && fs.mkdirSync('./dist');
fs.writeFileSync('./dist/bundle.js', content);
