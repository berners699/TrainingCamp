// 四则运算 加、减、乘、除
// 数字 和 符号当作非终结符（nonterminalSymbol）
// 基于产生式, ll 进行语法分析
/**
 * 编译原理的术语
 * reduce: 把好几项聚合起来,归约。
 * shift: 处理list每个字符是什么，移入。
 * closure
 * LL 语法分析: 从左到右移入，从左到右归约。
 * LR 语法分析：从左到右移入，从右到左归约。用栈数据结构
 * 
*/

/***
 * BNF 产生式,巴克斯诺尔范式
 * 
 * <MultiplicationExpression> ::= <Number> | <MultiplicationExpression> '*' <Number> | <MultiplicationExpression> '/' <Number>
 * <AdditiveExpression> ::= <MultiplicationExpression> | <MultiplicationExpression> '+' <AdditiveExpression> | <MultiplicationExpression> '-' <AdditiveExpression>
 */

/**
 *
 * 自增 i++, ++i
 * <Increase> ::= <Number>"++" | "++"<Number>
 * 增加括号,优先级最高
 * <Primary> ::= "(" <Expression> ")" | <Number>
 *
 * +，-单目运算符 正负号
 * <Unary> ::= <Primary> | "+"<Primary> | '-'<Primary>
 *
 * + - * /
 * 乘除二合一
 * <MultiplicationExpression> ::= <Unary> | <MultiplicationExpression> '/' <Unary> | <MultiplicationExpression> '*' <Unary>
 * 加减二合一
 * <AdditiveExpression> ::= <MultiplicationExpression> | <AdditiveExpression> '+' <MultiplicationExpression> | <AdditiveExpression> '-' <MultiplicationExpression>
 * <Expression> ::= <AdditiveExpression>
 *
 *
 * 增加 ||或 &&与 逻辑运算，优先于是最低的，比加减还要低，与比或高
 * LogicAndExpression ::= <AdditiveExpression> | <LogicAndExpression> '&&' <AdditiveExpression>
 * LogicOrExpression ::= <LogicAndExpression> | <LogicOrExpression> '||' <LogicAndExpression>
 *
 * 所有的运算符都是左结合。
 * = 是右结合，运算是从左到右, a = b = 1 相等于 a = (b = 1)
 * <Assignment> ::= <LogicOrExpression> | <LogicOrExpression>"="<Assignment>
 *
 * ** 幂运算也是右结合运算符，优先级高于乘除法
 *
 * 逗号，优先级最低
 * <ExpressionGroup> ::= <LogicOrExpression> | <ExpressionGroup>","<LogicOrExpression>
 *
 * IF
 * <IFExpression> ::= <ExpressionGroup> | "if""("<ExpressionGroup>")"<ExpressionGroup>
 *
 * 分号
 * <SplitExpression> ::= <ExpressionGroup> | <SplitExpression>";"<ExpressionGroup>
 * 
 * 
 * 乘除
 * <MultiplicationExpression> ::= <Primary> |
 * <MultiplicationExpression> '/' <Primary> |
 * <MultiplicationExpression> '*' <Primary>
 *
 * -----------------------------------------------------------------
 * <AdditiveExpression> 的 closure（包含集,首相展开的集合），把每个可能都展开。八个分支，3个函数，LL算法的核心
 * <AdditiveExpression> ::=
 * <AdditiveExpression> '+' <MultiplicationExpression> | addi
 * <AdditiveExpression> '-' <MultiplicationExpression> | addi
 * <MultiplicationExpression> | addi
 * <MultiplicationExpression> '/' <Primary> | mult
 * <MultiplicationExpression> '*' <Primary> | mult
 * <Primary> | mult
 * "(" <Expression> ")" | primary
 * <Number> primary
 * ----------------------------------------------------------------------------
 * **/

const wordAnalysis = (str)=>{
  let reg = /(?<number>[1-9][0-9]{0,}(\.[0-9]+){0,1}|0\.[0-9]{1,}|0)|(?<operator>\+|\-|\*|\/)|(?<primary>\(|\))/g;
  //let str = "1+(2-3)*4/6";
  let r = null,
    list = [];
  // 正则进行词法分析，
  while ((r = reg.exec(str))) {
    let {0: value} = r;
    let {number, primary, operator} = r.groups;
    //console.log(r)
    //console.log('---r.groups---',r.groups)
    list.push({
      value,
      //type: value
      type: (number && 'number') || value
    });
  }

  list.push({
    type: "EOF",
  });
  expressionParser(list)
  console.log(JSON.stringify(list, null, 4));
  return list;
}

wordAnalysis("1+(2-3)*4/6")
// additive执行前，list是所有的token
//additive(list);
// additive执行后，list是构建的语法分析树


//console.log(JSON.stringify(list, null, 4));

// 把树状结构遍历成表达式字符串
function pick(obj) {
  if (["+", "-", "*", "/"].includes(obj.type)) return obj.type;
  if (obj.value) return obj.value;
  return obj.children.map(pick).join("");
}
//console.log("origin", pick(list[0]));



// 加减二合一
// <AdditiveExpression> ::= 
// 1、<MultiplicationExpression> | addi
// 2、<AdditiveExpression> '+' <MultiplicationExpression> | addi
// 3、<AdditiveExpression> '-' <MultiplicationExpression> addi
// additive能合的前提，首项是multiplicative
function additive(list) {
  if (list[0].type === "number") {
    multiplicative(list);
    additive(list);
  } else if (list[0].type === "multiplicative") {
    let additiveSymbol = {
      children: [...list.slice(0, 1)],
      type: "additive",
    };
    list.splice(0, 1, additiveSymbol);
    additive(list);
  } else if (list[0].type === "additive") {
    if (list[1].type === "EOF") {
      return;
    } else {
      // 三合一,
      let children = list.splice(0, 2); //拿出前两个
      multiplicative(list); //执行完的第3个就出来了
      children.push(list.shift());
      let addSymbol = {
        children,
        type: "additive",
      };
      //list.splice(0, 1, addSymbol);
      list.unshift(addSymbol);
      additive(list);
    }
  }
}

/**
 * <MultiplicationExpression> ::=
 * <MultiplicationExpression> '/' <Primary> | mult
 * <MultiplicationExpression> '*' <Primary> | mult
 * <Primary> | mult
 * 
*/

// 乘除法
function multiplicative(list) {
  if (list[0].type === "number") { // 第一个type是number，把第一项转换成{type:'multiplicative',children: []}
    let mulSymbol = {
      children: [...list.slice(0, 1)],
      type: "multiplicative",
    };
    list.splice(0, 1, mulSymbol);
    multiplicative(list); // 继续调乘除法
  } else if (list[0].type === "multiplicative") { //第一个type是multiplicative
    if (
      list[1].type === "+" ||
      list[1].type === "-" ||
      list[1].type === "EOF"
    ) {
      return;
    } else { // 如果是乘除继续调用乘除
      let mulSymbol = {
        children: [...list.slice(0, 3)],
        type: "multiplicative",
      };
      list.splice(0, 3, mulSymbol);
      multiplicative(list);
    }
  }
}

/* 
 * <Number> | primary
 * "(" <Expression> ")" primary
 *
 * 1、定义产生式
 * 2、对每个产生式求closure
 * 3、closure每一行都是一个if
 *
 * */
function primaryParser(list) { //primary
  if(list[0].type === 'number') {
    let symbol = {
      children: [list.shift()],
      type: "primary",
    };
    list.unshift(symbol)
    //primaryParser(list);
  } else if(list[0].type === '(') {


    let leftPrimay = {
      type: 'primary',
      children: [list.shift()]
    }
    expressionParser(list);
    // [ <express> ) ... ]
    // list.splice(0, 2, )
    leftPrimay.children.push( list.shift() );
    leftPrimay.children.push( list.shift() );
    list.unshift(leftPrimay)
  }
}
/**
 * <AdditiveExpression> ::= 
 * <MultiplicationExpression> | ->生成 addi
 * <AdditiveExpression> '+' <MultiplicationExpression> | -> addi 
 * <AdditiveExpression> '-' <MultiplicationExpression> | -> addi
 * <Primary> | -> multi
 * <MultiplicationExpression> '*' <Primary> | -> multi
 * <MultiplicationExpression> '/' <Primary> | -> multi
 * '(' <expression> ')' | -> primary
 * <Number> -> primary
*/
function additiveParser(list) { // addi
  if(list[0].type === 'number' || list[0].type === '(') {
    primaryParser(list);
    additiveParser(list);
  } else if(list[0].type === 'multi') {
    if(list[1].type === '*' || list[1].type === '/') {
      mulitplicativeParser(list);
      additiveParser(list);
    } else {
      const symbol = {
        type: 'addi',
        children: [list.shift()]
      }
      list.unshift( symbol );
      additiveParser(list)
    }
  } else if(list[0].type === 'addi') {
    if(list[1].type === '+' || list[1].type === '-') {
      // 三合一,
      let children = list.splice(0, 2); //拿出前两个
      mulitplicativeParser(list); //执行完的第3个就出来了
      children.push(list.shift());
      let addSymbol = {
        children,
        type: "addi",
      };
      list.unshift(addSymbol);
      additiveParser(list);
    }
  }
}
/**
 * <MultiplicationExpression> ::= 
 * <Primary> | -> multi
 * <MultiplicationExpression> '/' <Primary> | -> multi
 * <MultiplicationExpression> '*' <Primary> | -> multi
 * '(' <expression> ')' | -> primary
 * <Number> -> primary
*/
function mulitplicativeParser(list) { //multi
  if(list[0].type === "number" || list[0].type === '(') {
    primaryParser(list)
    mulitplicativeParser(list);
  } else if(list[0].type === "multi") {
    if(list[1].type === '*' || list[1].type === '/') {
      let children = list.splice(0, 2); //拿出前两个

      primaryParser(list);

      let symbol = {
        children: [...children, list.shift()],
        type: "multi",
      };
      list.unshift(symbol);
      mulitplicativeParser(list);
    }
  } else if(list[0].type === 'primary') {
    let symbol = {
      type: 'multi',
      children: [list.shift()]
    }
    list.unshift(symbol)
    mulitplicativeParser(list)
  }
}
/* -----------------------------------------------------------------
* <expression> ::= 
* <AdditiveExpression> 的 closure（包含集,首相展开的集合），把每个可能都展开。
八个分支，3个函数，LL算法的核心
* <AdditiveExpression> '+' <MultiplicationExpression> | addi
* <AdditiveExpression> '-' <MultiplicationExpression> | addi
* <MultiplicationExpression> | addi
* <MultiplicationExpression> '/' <Primary> | multi
* <MultiplicationExpression> '*' <Primary> | multi
* <Primary> | multi
* "(" <expression> ")" | primary
* <Number> primary
* ----------------------------------------------------------------------------
* **/
function expressionParser(list) {
  if (list[0].type === "number" ||
    list[0].type === "(") {
    primaryParser(list);
    expressionParser(list);
  } else if (list[0].type === "addi") {
    if (list[1].type === "+"|| list[1].type === "-") {
      additiveParser(list);
      expressionParser(list);
    }
  } else if(list[0].type === 'multi') {
    if(list[1].type === '*' || list[1].type === '/') {
      mulitplicativeParser(list);
    } else {
      additiveParser(list);
    }
    expressionParser(list);
  } else if(list[0].type === 'primary') {
    mulitplicativeParser(list);
    expressionParser(list);
  }
}
