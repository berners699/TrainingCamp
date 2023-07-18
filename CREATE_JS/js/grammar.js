/*
js 里有什么
第一步：
    符号 的终结符 
    按优先级从上向下排列
    运算符: 
    ()
    new call . []
    ++ -- + - 
    + - * / % & | << >> >>> ** ^; 
    && || ^ =
    ?: 
    ,
*/
/** 
 * Literal 字面量，直接量
 * 类型记法 123
 * Object 1中对象
 * Undefined Null 2中空类型
 * String Number Boolean 3中基础类型
 * Symbol Bigint 后加Symbol,大整数两种类型
 * 
 * string 有3种literal '123' "123" `123`
 * number 有2种literal 整数（十，十六，二，八进制）和浮点数。123 1e9 0b 0x 0o 科学计数法，八进制
 * boolean 有2种literal true false
 * object 有4种literal {} [] function(){} /^$/
 * bigint 有1种literal 1n
 * null 有1种literal null
 * 
*/
/**
 * 变量
 * variable
*/

/**
 * 语句
 * statement：
 * {}
 * if for switchwhile
 * break continue
 * try catch finally
 * yield await
 * with
 * return
 * debugger
 * var const let
 * 
*/

/**
 * 函数
 * function
*/

/**
 * 类
 * class
*/

/**
 * 模块
 * module
*/

/**
 * 定义终结符正则规则
 * <NumberLiteral> ::= /^(0|[-]{0,1}[1-9][0-9]{0,})(\.[0-9]{0,}){0,1}$|^[-]{0,1}\.[0-9]{0,}$/
 * <StringLiteral> ::= /^(?:\"([^\r\n\"]|\\.){0,}\")|(?:\'([^\r\n\']|\\.){0,}\')$/;
 * <BooleanLiteral> ::= /^(?:true|false)$/;
 * <NullLiteral> ::= /^null$/;
 * <ObjectLiteral> ::= //;
 * <BingIntLiteral> ::= //;
 * <Variable> ::= /^[_$A-Za-z][_$A-Za-z0-9\u200D\u200C]*$/;
 * 
 * 产生式
 * Primary 字面量被括号括起来的表达式
 * <Literal> ::= <NumberLiteral> | <StringLiteral> | <BooleanLiteral> | <NullLiteral>
 * <Primary> ::="(" <Expression> ")" | <Literal> | <Identifier>
 * //<UnaryExpression>
 * //<NewExpression> ::= "new" <Primary> "(" ")"
 * //<CallExpression> ::= "new" <Primary> "(" ")" | <Primary> "(" ")"
 * <MemberExpression> ::= <Primary> | 
 *                        <MemberExpression> "." <Identifier> |
 *                        <MemberExpression> "[" <Expression> "]" |
 *                        "new" <MemberExpression> "(" ")" |
 *                        <MemberExpression> "(" ")"
 * 
 * <NewExpression> ::= <MemberExpression> | "new" <MemberExpression>
 * 
 * 可以放在等号左边的 左值
 * <LeftHandSideExpression> ::= <NewExpression> <CallExpression>
 * <Expression> ::= 
*/

// const mem = {
//     'Literal': [['NumberLiteral'], ['StringLiteral'], ['BooleanLiteral'], ['NullLiteral']],
//     // 'Primary': [["(", 'Expression', ")"], ['Literal'], ['Identifier']],
//     // 'MemberExpression': [
//     //     ['Primary'], 
//     //     ['MemberExpression', '.', 'Identifier'], 
//     //     ['MemberExpression', '[', 'Expression', ']'], 
//     //     ["new", "MemberExpression", "(", ")"], 
//     //     ["MemberExpression", "(",")"]
//     // ]
// };
const mem = {
    'Literal': [['NumberLiteral'], ['StringLiteral'], ['BooleanLiteral'], ['NullLiteral']],
    'Primary': [["(", 'Expression', ")"], ['Literal'], ['Identifier']],
    // 'MemberExpression': [
    //     ['Primary'], 
    //     ['MemberExpression', '.', 'Identifier'], 
    //     ['MemberExpression', '[', 'Expression', ']'], 
    //     ["new", "MemberExpression", "(", ")"], 
    //     ["MemberExpression", "(",")"]
    // ]
};
// const mem = {
//     'Literal': [['NumberLiteral'], ['StringLiteral'], ['BooleanLiteral'], ['NullLiteral']],
//     'Primary': [["(", 'Expression', ")"], ['Literal'], ['Identifier']],
//     'MemberExpression': [
//         ['Primary'], 
//         ['MemberExpression', '.', 'Identifier'], 
//         ['MemberExpression', '[', 'Expression', ']']
//     ]
// };
// const mem = {
//     'Literal': [['NumberLiteral'], ['StringLiteral'], ['BooleanLiteral'], ['NullLiteral']],
//     'Primary': [["(", 'Expression', ")"], ['Literal'], ['Identifier']],
//     'MemberExpression': [
//         ['Primary'], 
//         ['MemberExpression', '.', 'Identifier'], 
//         ['MemberExpression', '[', 'Expression', ']']
//     ],
//     'MultiExpression': [
//         ['MemberExpression'],
//         ['MultiExpression', '*', 'MemberExpression'],
//         ['MultiExpression', '/', 'MemberExpression'],
//         ['MultiExpression', '%', 'MemberExpression']
//     ],
//     'AddiExpression': [
//         ['MultiExpression'],
//         ['AddiExpression','+', 'MultiExpression'],
//         ['AddiExpression','-', 'MultiExpression']
//     ]
// };
// const mem = {
//     'Literal': [['NumberLiteral'], ['StringLiteral'], ['BooleanLiteral'], ['NullLiteral']],
//     'Primary': [["(", 'Expression', ")"], ['Literal'], ['Identifier']],
//     'MemberExpression': [
//         ['Primary'], 
//         ['MemberExpression', '.', 'Identifier'], 
//         ['MemberExpression', '[', 'Expression', ']']
//     ],
//     'MultiExpression': [
//         ['LeftHandSideExpression'],
//         ['MultiExpression', '*', 'LeftHandSideExpression'],
//         ['MultiExpression', '/', 'LeftHandSideExpression'],
//         ['MultiExpression', '%', 'LeftHandSideExpression']
//     ],
//     'AddiExpression': [
//         ['MultiExpression'],
//         ['AddiExpression','+', 'MultiExpression'],
//         ['AddiExpression','-', 'MultiExpression']
//     ],
//     'LeftHandSideExpression': [
//         ['MemberExpression']
//     ],
//     'AssignmentExpression': [
//         ['AddiExpression'],
//         ['LeftHandSideExpression', '=', 'AddiExpression'],
        
//     ]
// };
function getClosure(symbol) {
    const rules = [];
    const dictionary = new Set();
    const pool = [symbol]; // 广度搜，深度搜的结构
    while(pool.length !== 0) {
        const current = pool.pop();
        mem[current] && mem[current].forEach(closure => {
            //console.log(newRule,current)
            rules.push(
                {
                    closure: closure,
                    $reduce: current
                }
                //closure
            )
            const firstSymbol = closure[0];
            if(!dictionary.has( firstSymbol )) {
                dictionary.add( firstSymbol );
                pool.push( firstSymbol );
            }
        })
    }
    return rules;
}
function getClosure(type, mem) {
    const extended = new Set();
    let res = [];
    const stack = [type];
    while (stack.length > 0) {
        const symbol = stack.shift();
        if (extended.has(symbol)) continue;
        extended.add(symbol);
        const ruleBodys = mem.get(symbol) || [];
        for (let ruleBody of ruleBodys) {
            res.push({ ruleBody, $reduce: symbol });
            stack.push(ruleBody[0]);
        }
    }
    return res;
}
// 求rule的closure
const ExpressionClosure = getClosure('MemberExpression');
//console.log('----ExpressionClosure----', JSON.stringify(ExpressionClosure, null, 2))

// 对表达式进行词法分析,生成list。
const lexAnalyFun = (str)=> {
    let regStr = `(?<NumberLiteral>(0|[-]{0,1}[1-9][0-9]{0,})(\\.[0-9]{0,}){0,1}|[-]{0,1}\\.[0-9]{0,})
    (?<StringLiteral>(?:\\"([^\r\n\\"]|\\.){0,}\\")|(?:\\'([^\r\n\\']|\\.){0,}\\'))
    (?<BooleanLiteral>(?:true|false))
    (?<NullLiteral>null)
    (?<keywords>(?:new|let|var|const)(?![a-z0-9A-Z_$]))
    (?<Identifier>[a-zA-Z_$][a-zA-Z_$0-9]*)
    (?<Operator>\\(|\\)|\\[|\\]|\\.|\\=)
    (?<Variable>[_$A-Za-z][_$A-Za-z0-9\\u200D\\u200C]*)`;
    let reg = new RegExp(regStr.replace(/\n/g,"|").replace(/ /g, ""), "g")
    let r = null,
    list = [];

    
    while ((r = reg.exec(str))) {
        //console.log('-r-', r)
        let { 0: value, index } = r;
        let { NumberLiteral, StringLiteral, BooleanLiteral,
            keywords, Identifier, NullLiteral, Variable } = r.groups;

        //console.log('---r.groups---', r.groups)
        for(let key in r.groups) {
            if(r.groups[key] === undefined) {
                delete r.groups[key]
            }
        }
        list.push({
            value: Object.values(r.groups)[0],
            type: Object.keys(r.groups)[0],
        });
    }

    list.push({
        type: "EOF",
    });

    return list;
}
let str = "(1)";
const strlist = lexAnalyFun(str);
console.log('-----strlist----', JSON.stringify(strlist, null, 4))

const extendedState = new Map();
/**
 * @param {object} state 
 */
// 不一定带括号的四则运算
function getClosureStates(state) {
    extendedState.set( JSON.stringify( state ), state )
    for(let target of Object.keys(state)) {
        if(target.startsWith('$')) continue;
        // 每个属性的 closure
        const closures = getClosure(target);
        //console.log('---target---', target)
        //console.log('---closures---', closures)
        closures.forEach((item)=>{
            const {closure, $reduce: reduce} = item;
            let current = state;
            closure.forEach(symbol => {
                if(!current[symbol]) {
                    current[symbol] = {}
                }
                current = current[symbol]; 
            })
            current.$reduce = reduce;
            current.$count = closure.length;
        })
    }
    for(let target of Object.keys(state)) {
        if(target.startsWith('$')) continue;
        if(extendedState.has( JSON.stringify(state[target]) )) {
            state[target] = extendedState.get( JSON.stringify( state[target] ) )
        } else {
            getClosureStates(state[target]);
        };
        
    } 
    return state;
}

// 对List移入和归约，生成ast语法树
const expressionParse = (list)=> {

    // const initStates = {
    //     Literal: { EOF: {
    //         $finish: true
    //     }}
    // }
    const initStates = {
        Primary: { EOF: {
            $finish: true
        }}
    }
    // const initStates = {
    //     'MemberExpression': { EOF: {
    //         $finish: true
    //     }}
    // }
    // const initStates = {
    //     'AddiExpression': { EOF: {
    //         $finish: true
    //     }}
    // }
    // const initStates = {
    //     'AssignmentExpression': { EOF: {
    //         $finish: true
    //     }}
    // }
    let stateStack = [initStates]; //state的栈stack
    
    // 根据产生式求得closure
    getClosureStates(initStates);
    console.log('---求closure----', JSON.stringify(initStates, null, 2))

    let stack = []; // 生成树

    // shift的时候，state进行前进
    // 维护state 和 多次reduce的逻辑
    const shift = (symbol)=> {
        //console.log('----shift---symbol---', symbol);
        // if (!stateStack[stateStack.length - 1][symbol.type] && 
        //     !stateStack[stateStack.length - 1].$reduce) {
        //         return;
        // }
        // console.log('--symbol--331---', symbol, stateStack[stateStack.length - 1][symbol.type], stateStack[stateStack.length - 1].$reduce)
        while(!stateStack[stateStack.length - 1][symbol.type] && 
            stateStack[stateStack.length - 1].$reduce) {
            reduce();
        }
        
        stack.push( symbol );//移入是把新的东西push到stack,本质上是把symbol移入进stack栈里。
        stateStack.push ( stateStack[stateStack.length - 1][symbol.type] );
    }
    // 把识别( 改成接受state的指导
    // 直接操作stack, 根据state去操作stack,
    // 归约是把stack里的几个symbol合到一起，最后push到stack里
    const reduce = ()=> {
        const children = [];
        const current = stateStack[stateStack.length - 1]
        let count = current.$count;
        while( count > 0 ) {
            children.unshift( stack.pop() );
            // 操作stack的同时也要操作state的栈
            // stateStack永远比stack多一个state的栈
            stateStack.pop();
            count -= 1;
        }
        const token = {
            type: current.$reduce,
            children
        }
        shift(token)
    }
    for(let symbol of list) {
        shift( symbol )
    }
    return stack[0];
}
const ast = expressionParse(strlist);

// module.exports = {
//     expressionParse
// }

console.log('----ast---', JSON.stringify(ast, null, 2))
