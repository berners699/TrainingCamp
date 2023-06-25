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
 * number 有1种literal 123 1e9 0b 0x 0o 科学计数法，八进制
 * boolean 有2种literal true false
 * object 有4种literal {} [] function(){} /^$/
 * bigint 有1种literal 1n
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
 * 
 * <Literal> ::= <NumberLiteral> | <StringLiteral> | <BooleanLiteral> | <NullLiteral>
 * <Primary> ::="(" <Expression> ")" | <Literal> | <Variable>
 * //<NewExpression> ::= "new" <Primary> "(" ")"
 * //<CallExpression> ::= "new" <Primary> "(" ")" | <Primary> "(" ")"
 * <MemberExpression> ::= <Primary> | 
 *                        <MemberExpression> "." <Identifier> |
 *                        <MemberExpression> "[" <Expression> "]" |
 *                        "new" <MemberExpression> "(" ")" |
 *                        <MemberExpression> "(" ")"
 * <Expression> ::= 
*/