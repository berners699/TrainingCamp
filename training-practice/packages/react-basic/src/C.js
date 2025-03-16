import { useSelector } from "react-redux";

function C() {
    const { count } = useSelector(state => state.counter)

    return (<div>
        C组件{count}
    </div>)
}
export default C;