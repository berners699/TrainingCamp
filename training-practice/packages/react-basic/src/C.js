import { useSelector, useDispatch } from "react-redux";
// 导出actionCreater
import { increment, decrement, addToNum } from "./store/modules/counterStore";

function C() {
    const { count } = useSelector(state => state.counter)
    const dispatch = useDispatch();
    return (<div>
        C组件{count}
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(addToNum(10))}>add to 10</button>
        <button onClick={() => dispatch(addToNum(20))}>add to 20</button>
        {count}
        <button onClick={() => dispatch(increment())}>+</button>
        
    </div>)
}
export default C;