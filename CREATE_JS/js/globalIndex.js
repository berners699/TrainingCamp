
// number string boolean null undefined symbol bigInt

// 整数和浮点数

// string
// '' "" ``
/**
 * 
 * ( <Expression> )
 * primary
 * 
 * literal
 * 
 * identifier
 * 
 * MemberExpression
 * 
 * ++ --
 * unary
 * 
 * 
 * multiplicative
 * addtive
 * 
 * > < == === !== !=
 * || &&
 * =
 * 
 * Expression
 */

// boolean
// true false

// bigInt
// 1n
// object
// const rules = [
//    ['Primary', [['(', 'Expression', ')'], ['Literal'], ['Identifier']]],
//    ['Literal', [['NumberLiteral'], ['StringLiteral'], ['NullLiteral'], ['BooleanLiteral']]],
//    ['MemberExpression', [
//     ['Primary'],
//    ]]
// ];


// const initalState = {
//     'Literal': {EOF: {$finished: true}}
// }



// const mem = new Map(rules);
const extendedState = new Map();

function getClosureState(state, mem) {
    extendedState.set(JSON.stringify(state), state);
    for (let target of Object.keys(state)) {
        if (target.startsWith('$')) continue;
        const data = getClosure(target, mem);
        data.forEach(item => {
            const { ruleBody, $reduce: reduce } = item;
            let current = state;
            ruleBody.forEach(symbol => {
                if (!current[symbol]) {
                    current[symbol] = {};
                }
                current = current[symbol];
            });
            current.$reduce = reduce;
            current.$count = ruleBody.length;
        })
    }


    for (let target of Object.keys(state)) {
        if (target.startsWith('$')) continue;
        if (extendedState.has(JSON.stringify(state[target]))) {
            state[target] = extendedState.get(JSON.stringify(state[target]));
            continue;
        };
        getClosureState(state[target], mem);
    }
}

// getClosureState(initalState);


function expressionPrimary(list, { mem, initalState }) {
    let state = initalState;
    getClosureState(state, mem);
    const stack = [];
    const stateStack = [initalState];
    const len = list.length;
    let hasLineTerminator = false;

    // 移入
    function shift(symbol) {
        // console.log('shift 123', symbol);
        // console.log('stack 123', stack.map(s => s.type));
        // console.log('symbol', symbol);
        while (!stateStack[stateStack.length - 1][symbol.type] && stateStack[stateStack.length - 1].$reduce) {
            reduce();
        }

        if (!stateStack[stateStack.length - 1][symbol.type]) {
            if (symbol.type === 'EOF' || symbol.type === '}' || hasLineTerminator) {
                shift({
                    type: ';',
                    value: ';',
                });
                shift(symbol);
                return;
            }

        }
        stack.push(symbol);
        stateStack.push(stateStack[stateStack.length - 1][symbol.type]);
    }

    // 规约
    function reduce() {
        const children = [];
        const current = stateStack[stateStack.length - 1];
        let count = current.$count;
        while (count && count--) {
            children.push(stack.pop());
            stateStack.pop();
        }
        const symbol = {
            type: current.$reduce,
            children: children.reverse(),
        }
        shift(symbol);
    }


    for (let i = 0; i < len; i++) {
        const symbol = list[i];
        // const nextState = state[symbol.type];
        // console.log('nextState', nextState);
        // 判断nextState是否存在，存在入栈
        if (symbol.type === 'LineTerminator') {
            hasLineTerminator = true;
        } else {
            shift(symbol);
            hasLineTerminator = false;
        }
    }
    // console.log(JSON.stringify(stack[0], null, 2));
    return stack[0];
}


const s = `
(?<NumberLiteral>(?:0[xX][0-9a-fA-F]*|\\.[0-9]+|(?:[1-9]+[0-9]*|0)(?:\\.[0-9]*|\\.)?)(?:[eE][+-]{0,1}[0-9]+)?(?![_$a-zA-Z0-9]))
(?<BooleanLiteral>(?:true|false)(?![_$a-zA-Z0-9]))
(?<NullLiteral>null(?![_$a-zA-Z0-9]))
(?<StringLiteral>(?:\"[^\r\n]|\\\\"){0,}\\"|(?:\'[^\r\n]|\\\\'){0,}\\')
(?<keywords>(?:if|else|for|while|let|const|var|new|function|break|continue)(?![a-z0-9A-Z_$]))
(?<Identifier>[_$a-zA-Z][_$a-zA-Z0-9]*)
(?<Punctuator>\\+\\+|\\-\\-|\>\>|\\<\\<|\\&\\&|\\|\\||[\\:\\+\\-\\*\\/\\.\\=\\;\\(\\)\\{\\}\\>\\<])
(?<LineTerminator>[\\n])
`;
const regStr = s.trim().replace(/ /g, '').replace(/\n/g, '|');

const reg = new RegExp(regStr, 'g');
// let str = '1 + 2 * 3';
const list = [];
function parseExpression(char, { mem, initalState }) {
    let r;
    while (r = reg.exec(char)) {
        // console.log('r', r);
        const type = getType(r.groups) || r[0] || '';
        const value = getValue(type, r) || r[0];
        // console.log('type', type);
        list.push({
            type,
            value
        });
    }

    list.push({
        type: 'EOF'
    });
    return expressionPrimary(list, { mem, initalState });
}



function getType(groups) {
    if (groups['NumberLiteral']) {
        return 'NumberLiteral';
    } else if (groups['BooleanLiteral']) {
        return 'BooleanLiteral';
    } else if (groups['NullLiteral']) {
        return 'NullLiteral';
    } else if (groups['StringLiteral']) {
        return 'StringLiteral';
    } else if (groups['Primary']) {
        return 'Primary';
    } else if (groups['Identifier']) {
        return 'Identifier';
    } else if (groups['Literal']) {
        return 'Literal';
    } else if (groups['Expression']) {
        return 'Expression';
    } else if (groups['keywords']) {
        const key = groups['keywords'];
        return key;
    } else if (groups['Punctuator']) {
        return groups['Punctuator']
    } else if (groups['LineTerminator']) {
        return 'LineTerminator';
    }
}

function getValue(type) {
    if(type === 'Indentifier') {
        return data.groups['Indentifier'];
    } 
    return null;
}



module.exports = {
    parseExpression
}