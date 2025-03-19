<script setup lang="ts">
import Test from './components/Test'
const confirm = () => {
  console.log('---confirm--click---')
}
</script>

<template>
  <Test @click="console.log('---test-slot--click---')">
    <template #default>aaaa</template>
    <template #title>标题</template>
  </Test>
  <!-- 
    1. 类型：primary,secondary,text
    2. 尺寸：large,small,medium
    3. 形状：circle,round
    4. 禁用：disabled
    5. 加载中：loading
    6. 图标：icon
    7. 块级元素：block
   -->
  <SButton size="large" type="primary">确定</SButton>
  <SButton size="large" type="secondary">取消</SButton>
  <SButton size="large" type="text">文本</SButton>
  <br/>
  <SButton size="small" type="primary">small</SButton>
  <SButton size="medium" type="primary">medium</SButton>
  <SButton size="large" type="primary">large</SButton>
  <br/>
  <SButton size="small">small</SButton>
  <SButton size="medium">medium</SButton>
  <SButton size="large">large</SButton>
  <br/>
  <SButton size="medium" type="primary" disabled>确定</SButton>
  <SButton size="large" type="primary" disabled>disabled</SButton>
  <br/>
  <SButton size="medium" disabled>确定</SButton>
  <SButton size="large" disabled>disabled</SButton>
  <br/>
  <SButton type="primary" size="medium" @click="confirm">确定</SButton>
  <SButton type="primary" size="small" disabled @click="confirm">确定</SButton>
  <br/>
  <SButton size="large" type="primary" block>确定</SButton>
  <SButton size="large" type="secondary" block>取消</SButton>
</template>

<style scoped></style>
