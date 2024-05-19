<template>
  <div class="container">
    <h1>练习has伪类选择器</h1>
    <h2>练习has伪类选择器</h2>
    <h3>练习has伪类选择器</h3>
    <h4>练习has伪类选择器</h4>
    <span>相邻兄弟1---span</span>
    <span>兄弟2---span</span>
    <span>兄弟3---span</span>
    <p>兄弟4---p</p>
    <p>兄弟5---p</p>
    <div>兄弟6---div</div>
    <div>兄弟7---div</div>
    <div>兄弟8---div</div>
    <div class="list list2" id="list">
      <p>内三层的---p</p>
      <span>内三层的---span</span>
    </div>
    <a href="javascript:;" role="button egg" class="cs-button">提交按钮</a>
    <img alt="qlogo" tabindex="0" />
    <img class="icon-qrcode" src="@/assets/logo.png" alt="logo" />
    <span class="hs">操作文本</span>
    <input name="input" value="可编辑输入框" />
    <span name="fo" tabindex="0">测试:focus</span>
    <button name="del">删除</button>
  </div>
</template>
<style scoped>
.container {
}
/* [name] {
  color: blueviolet !important;
} */
a[role~="egg"] {
  color: brown;
}
/* :has(~ span) {
  color: green;
} */
/* :has(+ :is(h2, h3, h4)) {
  color: red;
} */
/* :is(h2, h3, h4, + span) {
  color: aqua;
} */
[name="input"] {
  color: orange;
}
[name="input"]:focus {
  color: olive;
}
[name="fo"] {
  color: gray;
}
[name="fo"]:focus {
  color: red;
}
[name="del"] {
  background-color: red;
  border: 0 none;
  color: #fff;
  visibility: hidden;
}
[name="del"]:focus {
  visibility: visible;
}

.cs-button {
  background-color: darkblue;
  color: white;
}
.cs-button:hover {
  background-color: blue;
}
.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list.list {
  color: blue;
}
.list2[class] {
  color: greenyellow;
}
#list {
  color: red;
}
/* h1 ~ span {
  color: blue;
} */

/* img {
  display: none;
}
a:hover + img {
  display: inline-block;
} */
.icon-qrcode {
  display: none;
}
:focus + .icon-qrcode {
  display: inline;
}
</style>
