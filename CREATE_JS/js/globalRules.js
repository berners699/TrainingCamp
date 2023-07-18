const globalRules = [
    ['Primary', [['(', 'Expression', ')'], ['Literal'], ['Identifier']]],
    ['Literal', [
        ['NumberLiteral'], 
        ['StringLiteral'], 
        ['NullLiteral'], 
        ['BooleanLiteral'], 
        ['ObjectLiteral'],
        // ['FunctionExpressions'], // TODO
    ]],
    ['ObjectLiteral', [
        ['{', '}'],
        ['{', 'PropertyList', '}']
    ]],
    ['PropertyList', [
        ['Property'],
        ['PropertyList', 'Property']
    ]],
    ['Property', [
        ['StringLiteral', ':', 'Expression'],
        ['Identifier', ':', 'Expression'],
    ]],
    ['MemberExpression', [
        ['Primary'],
        ['MemberExpression', '[', 'Expression', ']'],
        ['MemberExpression', '.', 'CallExpression'],
        ['MemberExpression', '(', ')'],
        ['MemberExpression', '(', 'Expression', ')'],
    ]],
    ['MultiplicativeExpression', [
        ['UpdateExpression'],
        ['MultiplicativeExpression', '*', 'UpdateExpression'],
        ['MultiplicativeExpression', '/', 'UpdateExpression'],
        ['MultiplicativeExpression', '%', 'UpdateExpression'],
    ]],
    ['AdditiveExpression', [
        ['MultiplicativeExpression'],
        ['AdditiveExpression', '+', 'MultiplicativeExpression'],
        ['AdditiveExpression', '-', 'MultiplicativeExpression'],
    ]],
    ['LeftHandSideExpression', [
        ['NewExpression'],
        ['CallExpression'],

    ]],
    ['NewExpression', [
        ['MemberExpression'],
        ['new', 'NewExpression']
    ]],
    ['CallExpression', [
        ['MemberExpression', 'Arguments'],
        ['CallExpression', 'Arguments'],

    ]],
    ['Arguments', [
        ["(", ")"],
        ["(", "ArgumentList", ")"]
    ]],
    ['ArgumentList', [
        ["AssigmentExpression"],
        ["ArgumentList", ",", "AssigmentExpression"],
    ]],
    ['AssigmentExpression', [
        ['RelationalExpression'],
        ['LeftHandSideExpression', '=', 'AssigmentExpression'],
    ]],
    ['RelationalExpression', [
        ['LogicalExpression'],
        ['RelationalExpression', '>', 'LogicalExpression'],
        ['RelationalExpression', '<', 'LogicalExpression'],
    ]],
    ['Expression', [
        ['AssigmentExpression'],
        ['Expression', ',', 'AssigmentExpression'],
    ]],
    ['UpdateExpression', [
        ['LeftHandSideExpression'],
        ['UpdateExpression', '++'],
        ['UpdateExpression', '--'],
        ['++', 'UpdateExpression'],
        ['--', 'UpdateExpression'],
    ]],
    ['BitwiseExpression', [
        ['AdditiveExpression'],
        ['BitwiseExpression', '>>', 'AdditiveExpression'],
        ['BitwiseExpression', '<<', 'AdditiveExpression'],
    ]],
    ['LogicalExpression', [
        ['BitwiseExpression'],
        ['LogicalExpression', '&&', 'BitwiseExpression'],
        ['LogicalExpression', '||', 'BitwiseExpression'],
    ]],
    ['Statement', [
        ['ExpressionStatment'],
        ['IfStatment'],
        ['ForStatment'],
        ['Declaration'],
        ['BlockStatement'],
        ['FunctionDeclaration'],
        ['BreakStatement'],
        ['ContinueStatement'],
    ]],
    ['ExpressionStatment', [
        ['Expression', ';']
    ]],
    ['BreakStatement', [
        ['break', ';']
    ]],
    ['ContinueStatement', [
        ['continue', ';']
    ]],
    ['IfStatment', [
        ['if', '(', 'Expression', ')', 'Statement'],
        ['if', '(', 'Expression', ')', 'Statement', 'else', 'Statement'],
    ]],
    ['ForStatment', [
        ['for', '(', 'Expression', ';', 'Expression', ';', 'Expression', ')', 'Statement']
    ]],
    ['Declaration', [
        ['var', 'Identifier', '=', 'Expression', ';'],
        ['const', 'Identifier', '=', 'Expression', ';'],
        ['let', 'Identifier', '=', 'Expression', ';'],
    ]],
    ['Parameters', [
        ['Identifier'],
        ['Parameters', 'Identifier']
    ]],
    ['FunctionDeclaration', [
        ['function', 'Identifier', '(', 'Parameters', ')', 'BlockStatement'],
        ['function', 'StringLiteral', '(', 'Parameters', ')', 'BlockStatement'],
        ['function', 'Identifier', '(', ')', 'BlockStatement'],
        ['function', 'StringLiteral', '(', ')', 'BlockStatement'],
    ]],
    ['BlockStatement', [
        ['{', '}'],
        ['{', 'StatementList', '}'],
    ]],
    ['StatementList', [
        ['Statement'],
        ['StatementList', 'Statement']
    ]],
    ['Program', [
        ['StatementList']
    ]]
];

module.exports = globalRules;