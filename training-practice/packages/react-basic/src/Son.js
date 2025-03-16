import A from './A'
import B from './B'
import { useState } from 'react'
function Son(props) {
    // props是父组件传递给子组件的数据对象
   // console.log(props);
    const sonMsg = 'this is son msg'
    const [msg, setMsg] = useState('');
    const [show, setShow] = useState(true);
    const getMsg = (msg) => {
        setMsg(msg);
    }
    return (
        <div>
            我是子组件 {props.name} {props.children}
            我是子组件的msg: {msg}
            <button onClick={() => props.onGetSonMsg(sonMsg)}>传递数据给父组件</button>
            <button onClick={() => setShow(false)}>卸载A组件</button>
            { show && <A getAName={getMsg}/>}
            <B aname={msg}/>
        </div>
    )
}
export default Son;