import { useSelector, useDispatch } from "react-redux";
// 导出actionCreater
import { increment, decrement, addToNum } from "./store/modules/counterStore";
import { fetchChannelList  } from "./store/modules/channelStore";
import { useEffect } from "react";

function C() {
    const { count } = useSelector(state => state.counter)
    const { channelList } = useSelector(state => state.channel)
    const dispatch = useDispatch();
    // 
    useEffect(() => {
        dispatch(fetchChannelList())
    }, [dispatch])
    return (<div>
        C组件{count}
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(addToNum(10))}>add to 10</button>
        <button onClick={() => dispatch(addToNum(20))}>add to 20</button>
        {count}
        <button onClick={() => dispatch(increment())}>+</button>
        <ul>
            {channelList.map(item => <li key={item.id}>{item.name}</li>)}
        </ul>
    </div>)
}
export default C;