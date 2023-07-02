const {start, setEmitCallback} = require('./domAnalyze');
const css = require('css');
const options = { source: 'source.css' };
let styleSheet = null;
const html = `<html lang="en">
<head>
    <title>Document</title>
    <style>
        body{
            width: 800px;
            height: 800px;
        }
        .container{
            display: flex;
            justify-content: start;
            width: 600px;
            height: 800px;
        }
        .item {
            width: 30px;
        }
        .item1 {
            align-self: stretch;
        }
        .item2 {
            width: 150px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="item item1"></div>
        <div class="item item2"></div>
        <div class="item"></div>
    </div>
</body>
</html>`
setEmitCallback(token => {
    if (token.type === 'text') {
        // 取栈顶的最后一个children
        let popChildren = stack[stack.length - 1].children;
        let textNode = null;
        //console.log('---popchildren---', popChildren)
        if (popChildren.length && popChildren[popChildren.length - 1].type === 'text') {
            textNode = popChildren[popChildren.length - 1];
        } else {
            textNode = {
                type: 'text',
                value: ""
            };
            popChildren.push(textNode);
        }
        textNode.value += token.value;
    } else if (!token.isClose) {
        //console.log('--false--isClose---', token);
        const element = {
            type: 'element',
            tagName: token.tagName,
            attributes: token.attributes,
            children: [],
            parent: stack[stack.length - 1]
        };
        applyStyle(element);

        // 创建了element之后，我们就要立刻确定他身上的css属性了。
        stack[stack.length - 1].children.push(element);
        stack.push(element);
        //console.log('------stack------', stack)

    } else {
        // console.log('--true--isClose---', token);
        if (stack[stack.length - 1].tagName !== token.tagName) {
            console.error('tag missing match')
        } else {
            // layout 的时机---元素结束的时候
            layout(stack[stack.length - 1])
        }
        // 找到样式标签，将样式标签种的样式应用到对应的元素上。
        if (token.tagName === 'style') {
            
            const content = stack[stack.length - 1].children[0].value;
            //const content = 'body { font-size: 12px; }'
            const style = css.parse(content, options);
            styleSheet = style;
            //const ast = JSON.stringify(style, null, '  ');
            //console.log('--ast---', ast);
        }
        stack.pop();
    }
})

//
function layout(container) {
    // flex container
    if (container.style?.display?.value === 'flex') {
        // 主轴 main size 宽/高
        // 主轴开始 main start left/right
        // 主轴结束 main end left/right
        // 交叉轴 cross size 宽/高
        // 交叉轴 cross start top/bottom
        // 交叉轴 cross end top/bottom
        let mainSize = 'width', mainStart = 'left', mainEnd = 'right', mainSign = 1,
            crossSize = 'height', crossStart = 'top', crossEnd = 'bottom';
        if (container.style?.['flex-direction']?.value === 'row') {
            mainSize = 'width';
            mainStart = 'left';
            mainEnd = 'right';
            crossSize = 'height';
            crossStart = 'top';
            crossEnd = 'bottom';
            mainSign = 1;
            
        } else if (container.style?.['flex-direction']?.value === 'row-reverse') {
            mainSize = 'width';
            mainStart = 'right';
            mainEnd = 'left';
            crossSize = 'height';
            crossStart = 'top';
            crossEnd = 'bottom';
            mainSign = -1;
        } else if (container.style?.['flex-direction']?.value === 'column') {
            mainSize = 'height';
            mainStart = 'top';
            mainEnd = 'bottom';
            crossSize = 'width';
            crossStart = 'left';
            crossEnd = 'right';
            mainSign = 1;
        } else if (container.style?.['flex-direction']?.value === 'column-reverse') {
            mainSize = 'height';
            mainStart = 'bottom';
            mainEnd = 'top';
            crossSize = 'width';
            crossStart = 'left';
            crossEnd = 'right';
            mainSign = -1;
        }
        let totalWidth = parseFloat(container?.style?.[mainSize]?.value);
        let restSize = parseFloat(container?.style?.[mainSize]?.value);
        let totalFlex = mainSign === 1 ? 0 : parseFloat(container?.style?.[mainSize]?.value ?? 0)
        let itemCount = 0;
        for(let c of container.children) {
            if (c.type === 'text') {
                continue;
            }
            itemCount += 1;
            if (c?.style?.[mainSize]?.value) {
                restSize -= parseFloat(c?.style?.[mainSize]?.value) ?? 0
                totalFlex += parseFloat(c?.style?.flex?.value) ?? 0
            }
            
        }
        if (totalFlex === 0) {
            //
            let align = container.style['justify-content']?.value;
            let prev = 0;
            let step = 0;
            if (align === 'start') {
                prev = 0;
            } else if (align === 'end') {
                prev = restSize;
            } else if (align === 'center') {
                prev = restSize / 2;
            } else if (align === 'space-between') {
                prev = 0;
                step = restSize / (itemCount - 1);
            } else if (align === 'space-around') {
                step = restSize / itemCount;
                prev = step / 2;
            } else if (align === 'space-evenly') {
                step = restSize / (itemCount + 1);
                prev = step;
            }
            for(let c of container.children) {
                let childrenWidth = parseFloat(c?.style?.width?.value ?? 0);
                c.computedStyle[mainStart] = prev;
                prev += childrenWidth + step;
            }
        } else {
            let itemWidth = restSize / totalFlex;
            // 当前循环到哪里了
            let prev = 0;
            for(let c of container.children) {
                if (c.type === 'text') {
                    continue;
                }
                if (c?.style?.flex?.value && !c?.style?.[mainSize]) {
                    if (!c.computedStyle) {
                        c.computedStyle = {}
                    }
                    c.computedStyle[mainSize] = parseFloat(c?.style?.flex?.value ?? 0) * itemWidth
                }
                // 计算主轴位置和大小
                c.computedStyle[mainSize] = prev;
                c.computedStyle[mainEnd] = c.computedStyle[mainStart] + c.computedStyle[mainSize] * mainSign;
                prev += c?.computedStyle[mainSize] * mainSign;

            }
        }
        // 处理cross轴
        const containerHeight = parseFloat(container.style[crossSize].value ?? 0)
        for(let c of container.children) {
            let align = container.style['align-items'];
            if(c?.style?.['align-self']) {
                align = c?.style?.['align-self']
            }
            if (align === 'stretch') {
                c.computedStyle[crossStart] = 0;
                c.computedStyle[crossEnd] = containerHeight; // 父容器高度
            } else if (align === 'center') {
                c.computedStyle[crossStart] = (containerHeight - c.computedStyle[mainSize])/2;
                c.computedStyle[crossEnd] = (containerHeight - c.computedStyle[mainSize])/2 + c.computedStyle[mainSize];
            } else if (align === 'start') {
                c.computedStyle[crossStart] = 0;
                c.computedStyle[crossEnd] = c.computedStyle[mainSize];
            } else if (align === 'end') {
                c.computedStyle[crossStart] = containerHeight - c.computedStyle[mainSize];
                c.computedStyle[crossEnd] = containerHeight;
            }
        }
        console.log('--flex-container', container)
    }
}

//
function applyStyle(element) {
    //检查当前有没有css规则
    if (!styleSheet) return false;
    // 检查元素是否匹配标签的要求
    let rules = styleSheet.stylesheet.rules;
    for(let rule of rules) {
    
        //console.log('--rule--',rule, element);
        let selectors = rule.selectors[0].split(' ');
        const specificity = compoundSelectorMatch(selectors[selectors.length - 1], element);
        if (specificity) {
            const declarations = rule.declarations;
            const newSpecificity = specificity.reduce((p, c)=> c + p * 65536, 0);
            element.style = element.style || {};
            element.computedStyle = Object.create(element.style);
            for(let declaration of declarations) {
                const old = element.style[declaration.property];
                
                if (!old || old.specificity < newSpecificity) {
                    element.style[declaration.property] = {
                        value: declaration.value,
                        specificity: newSpecificity
                    }
                }
            }
            //console.log(selectors, '--match--', element);
            //console.log('------stack------', stack)
        }
    }
    // console.log('---applyStyle-styleSheet--', JSON.stringify(styleSheet, null, 2));
    // console.log('---applyStyle-element--', element);
}

function compoundSelectorMatch(selector, element) {
    // class id type 
    let word = null;
    let regExp = /#[a-z]+|\.[a-z]+|[a-z]+/g;
    let specificity = [0,0,0];// 优先级
    while(word = regExp.exec(selector)) {
        //console.log('-word--', word);
        const attributes = element.attributes;

        if (word[0].charAt(0) === '#') {
            //id
            specificity[0] += 1;
            if (word[0].slice(1) !== attributes.id) {
                return false;
            }
        } else if (word[0].charAt(0) === '.') {
            //class
            specificity[1] += 1;
            if(!attributes.class) return false;
            const classList = attributes.class.split(' ');
            if (!classList.includes(word[0].slice(1))) {
                return false;
            }
        } else {
            //type
            specificity[2] += 1;
            if (element.tagName !== word[0]) {
                return false
            }
        }
    }
    return specificity;
}

function complexMatch(selectors, element) {
    //const self
    while(selectors.length) {
        const selector = selectors.pop();
        while(!compoundSelectorMatch(element.parent, selector) && element) {
            element = element.parent;
        }
        if (!element) {
            return false;
        }
    }
    if (selectors.length === 0) {
        return true;
    }
}

let current = start;
const stack = [{type: 'document',children: []}];
for(let c of html) {
    //console.log(c, current.name)
    current = current(c);
}
//console.log('----stack---', JSON.stringify(stack, null, 2));

