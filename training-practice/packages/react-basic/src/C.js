import { useSelector, useDispatch } from "react-redux";
// 导出actionCreater
import { increment, decrement } from "./store/modules/counterStore";

function C() {
    const { count } = useSelector(state => state.counter)
    const dispatch = useDispatch();
    return (<div>
        C组件{count}
        <button onClick={() => dispatch(decrement())}>-</button>
        {count}
        <button onClick={() => dispatch(increment())}>+</button>
        
    </div>)
}
export default C;