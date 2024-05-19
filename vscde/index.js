//-- 光标移动 --
// Ctrl + LeftArrow 移到单词的最左侧
// Ctrl + RightArrow 移到单词的最右侧
// Ctrl + Shift + LeftArrow 向左选中单词
// Ctrl + Shift + RightArrow 向右选中单词
// Home / End 把光标移动到行首或者行位
// Ctrl + Shift + \ 实现花括号之间跳转
// Ctrl + Home / End 移动到文档的第一行或者最后一行
// Ctrl + Shift + P 搜索选中括号所有内容，选中光标闪烁的括号。或第一个括号。

// -- 删除操作 --
// Ctrl + Shift + P 搜索删除右侧所有内容，删除光标当前行右侧的内容
// Ctrl + Shift + P 搜索删除左侧所有内容，删除光标当前行左侧的内容

// -- 自定义快捷键 --
// Ctrl + Shift + P 搜索打开键盘快捷键方式
// Ctrl + Shift + ] 自定义键盘快捷键，选中括号内所有内容

// -- 代码行编辑 --
// Ctrl + Shift + K 删除焦点单行和删除选中多行
// Ctrl + X 删除焦点单行和删除选中文本块
// Ctrl + Enter 在当前行的下面新开一行
// Ctrl + Shift + Enter 在当前行的上面新开一行
// Alt + LeftArrow / TopArrow 将当前行或选中多行向上 或者 向下移动
// Alt + Shift + LeftArrow / TopArrow 复制当前行或选中多行到当前行的上面 或者 下面
// Ctrl + U 光标退回到上一个位置
// Ctrl + Shift + P 搜索按升序/降序排列行，排列选中文本块
// Ctrl + Shift + P 搜索合并行，合并选中文本块
// Ctrl + Shift + P 搜索大写转换，调节字符大小写
// Ctrl + / 注释

// -- 重构--
// 光标放到函数名或变量名上，按下F2，这样函数名或变量名都会被修改
// 选中代码块，灯泡图标，选择对应的重构方式

// -- 文本编辑 --
// 选中代码块，拖拽到某处，实现剪切+复制
// 按下Ctrl +选中代码块拖拽到某处，实现复制粘贴到某处

// -- 多光标 --
// 1. 鼠标 + Alt 选中多光标
// 2. Ctrl + Alt + DownArrow
// 3. Ctrl + D 逐个选中当前相同的单词
// 4. 选中多行代码 + Alt + Shift + i ,每行的最后都有创建光标
// 5.
function getList() {
  bar("Hello World");

  console.log(1);
}
function bar() {}
getList();

function bar() {}
const foo = {
  padding: "15px",
  margin: "15px",
  fontsize: "15px",
};
