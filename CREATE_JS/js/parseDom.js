const { start } = require('./domAnalyze');

const html = `<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        #id{
            font-size: 16px;
            font-weight: bold;
            width: 200px;
            height: 100px;
            background-color: blue;
            color: green;
        }
        .classname{

        }
        div:hover{
            color: red;
        }
        a:active{}
        a:link{}
        a:any-link{}
        a:visited{}
        input[arr=name]{}
        div span{}
        div > span{}
        div ~ span{}
        div + span{}
        namespace 是xml的概念， xmlns="url" 
        (svg mathml)经常嵌进html

        css是若干条规则组成的，如何确定一个元素上匹配了哪个css规则？

        
        , 分割的叫选择器列表
        列表里面叫做复杂选择器
        单个元素的选择器叫复合选择器
        单个规则叫简单选择器
        简单构成复合，复合通过连接符构成复杂，复杂通过逗号链接构成选择器列表
        选择器优先级针对于复杂选择器，不针对于选择器列表。

        specificity
        6级选择器优先级：
        !important
        inline style
        @layer
        id
        class tag attr :active ::before

        html div 优先级为0002
        html div#id 优先级为0102
        html div#id.a.b 优先级为0122
        

    </style>
</head>
<body>
    <div id="id" class="classname">app 112233</div>
</body>
</html>`

let current = start;
for (let c of html) {
    console.log(c, current.name)
    current = current(c);
}