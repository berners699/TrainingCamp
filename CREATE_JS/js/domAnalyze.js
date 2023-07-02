/**
 * html 节点：
 * element 元素 ---主要， 以标签的形式，一对tag构成element的描述
 * text 文本    ---主要
 * doctype
 * 注释
 * <![CDATA[]]>
 * 
 * 解析DOM, 从文字上主要识别：起始标签，结束标签，文字。还有注释，cdata 等。
 * 当过来一段html代码，会一个词一个词向下扫，根据字符判断类型。识别的过程使用状态机，FSM finite state machine有限状态机。
 * 每一个状态是一个机器，机器有输入、输出和计算逻辑，根据输入输出进行状态迁移。
 * 
 * 
*/

let tagToken;
let attributeNameString = '';
let attributeValueString = '';
let emit;

function start(char) {
    if (char === '<') {
        tagToken = {
            type: 'tag',
            tagName: '',
            attributes: {},
            isClose: false
        }
        return tag;
    } else {
        // 提交文本token
        emit({
            type: 'text',
            value:  char
        });
        return start;
    }
}

function tag(char) {
    if (char === '/') {
        tagToken.isClose = true;
        return closeTag;
    } else {
        // tagToken.tagName += char;
        // reconsume 输入需要给下一个用的时候，使用reconsume
        return openTag(char);
    }
}

// function text(char) {
//     if (char === '<') {
//         return tag;
//     } else {
//         return text;
//     }
// }

function closeTag(char) {
    if (char === '>') {
        //console.log('---closeTag---', tagToken);
        emit(tagToken);
        return start;
    } else {
        tagToken.tagName += char;
        return closeTag;
    }
}

function openTag(char) {
    if (char === '>') {
        //console.log('---openTag---',tagToken);
        emit(tagToken);
        return start;
    } else if (char === ' ') {
        return beforeAttribute;
    } else {
        tagToken.tagName += char;
        return openTag;
    }
}

function beforeAttribute(char) {
    if (char === ' ') {
        return beforeAttribute;
        
    } else if (char === '>') {
        //console.log('---beforeAttribute---',tagToken);
        emit(tagToken);
        return start;
    } else {
        attributeNameString = "";
        attributeValueString = "";
        return attributeName(char);
    }
}

function attributeName(char) {
    if (char === '=') {
        return attributeValue;
    } else {
        attributeNameString += char;
        return attributeName;
    }
}

function attributeValue(char) {
    if (char === '"') {
        return doubleQueted;
    } else {
        throw new Error('')
    }
}

function doubleQueted(char) {
    if (char === '"') {
        tagToken.attributes[attributeNameString] = attributeValueString;
        return afterAttribute;
    } else {
        attributeValueString += char;
        return doubleQueted;
    }
}

function afterAttribute(char) {
    if (char === ' ') {
        return beforeAttribute;
    } else if (char === '>') {
        //console.log('---afterAttribute---', tagToken);
        emit(tagToken);
        return start;
    } else {
        throw new Error('')
    }
}



function setEmitCallback(newEmit) {
    emit = newEmit;

}

module.exports = {start, setEmitCallback};
