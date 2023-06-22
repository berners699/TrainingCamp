/*
非图灵完备的语言，描述html表现演示的声明语言。
1、级联机制：选择起，优先级
2、样式：排版，渲染，元素行为

css规则：
普通规则：
特殊规则：at-rule 例：@charset , @import, 
- @media 和 @support 这两个规则是media query 媒体查询
- @namespace 指定默认 xml 的命名空间
- @layer 用于管理优先级
- @couter-style 生成一种列表项样式，用于list-style属性
- @font-face 生成一种自定义字体，用于font-family属性
- @key-frames 用于animation 属性

css的选择器机制，css的级联能力
根据某些特征选取HTML元素，为其指定一些属性

css级联能力：
简单选择器：类型，全体，id， class, 属性，伪类，伪元素
复合选择器：有顺序规则，更多维度搜索 空格：后代，>子代，~后继，+直接后继，||列选择器
选择器的优先级：tag < .class < #id < inline < @layer < !important
继承属性和默认属性
变量与函数 - var 函数，变量
body{ --color: black, background-color: var(--color)}
min(x,y) max(x,y) clamp(min,default,max) calc(50% - 50px)

伪类与伪元素

伪类：
1、伪类是一系列由CSS规定好的选择器
2、普通型 :root
3、函数型 :nth-child(4n-1)

树结构关系伪类
:root 树的根元素。在scope css 和 shadow dom 中:root 不同于html
:empty 没有子节点的元素
:nth-child 和 :nth-last-child
:first-child :last-child  第一个和最后一个元素
:only-child 唯有一个子元素的元素
S:nth-of-type(An+B)是:nth-child(|An+B| of S)的另一种写法
nth-last-of-type
first-of-type
ast-of-type
only-of-type

链接与行为伪类
:any-link, :link, :hover, :active, :focus, :target

逻辑伪类
:not

伪元素：
::first-line, ::first-letter , ::before , ::after

小结：媒体查询，页面模型，兼容性检测，属性继承机制，变量以及函数


layout 排版 与 活字印刷
web排版 - 正常流的原理
1、格式化上下文
2、格式化上下嗯 + 盒/文字 = 位置
 formatting context + boxed/charater = positions
总体思路：
  1、学习文体排版模型：文字模型，默认基线对齐vertical-line, line-height,vertical-align,
    white-space, hyphens, word-break, 
  2、学习盒模型：content, padding, border, margin 。box-sizing 修改盒模型
  3、学习各种格式化上下文
    正常流：块级格式化上下文（BFC）与行内格式化上下文（IFC），浮动，定位，containing block，分栏

    弹性排版：弹性格式化上下文（FFC），flex排版解决CSS三大难题（垂直居中，两列等高，自适应宽）
    网格排版：网格格式化上下文（GFC），grid排版，
        css第三代排版方案；
        将一个容器以垂直的横纵线切分成一个网格：即grid

        
绘制
颜色概论
光的基础知识
RGB颜色
LAB颜色
反射 HSV HSL
    


*/