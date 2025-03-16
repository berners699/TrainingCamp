import { createSlice } from "@reduxjs/toolkit";

const counterStore = createSlice({
  name: "counter",
  // 初始state
  initialState: { count: 0 },
  // 编写我们修改数据的方法，同步方法，支持直接修改
  reducers: {
    increment(state) {
      state.count += 1;
    },
    decrement(state) {
      state.count -= 1;
    },
    addToNum(state, action) {
        state.count = action.payload
    }
  },
});

// 解构出创建action对象的函数 {actionCreater}
const { increment, decrement, addToNum } = counterStore.actions;
// 获取 reducer函数
const reducer = counterStore.reducer;
// 以按需导出的方式导出 actionCreater
export { increment, decrement, addToNum };
// 以默认导出的方式导出 reducer
export default reducer;