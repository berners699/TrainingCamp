import {useContext, useEffect, useState} from 'react';
import msgContext from './MyContext';
import useTaggle from './customhook'
const URL = 'http://geek.itheima.net/v1_0/channels';
function B({aname}) {
    const msg = useContext(msgContext);
    // 创建个状态
    const [list, setList] = useState([])
    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(0)
    const { value, toggle} = useTaggle()

    /*
    *useEffect副作用函数没有依赖数组时，组件初始化渲染+组件更新时执行
    * useEffect(() => {
        console.log('useEffect执行了...')
    })
    */ 
    /*
    * 2.传入空数组依赖,只会在组件初始化时执行一次，组件更新时不执行
    * useEffect(() => {
        console.log('useEffect执行了...')
    }, [])
    */
    /**
     * 3.传入依赖数组，只有在依赖项发生变化时执行
    */
    useEffect(() => {
        // 额外的操作，获取频道列表
        console.log('useEffect执行了...')
        // fetch(URL).then(res => res.json()).then(data => {
        //     setList(data.data.channels)
        // })
    }, [count])
    return (<div>
        B组件, {aname}{msg}
        <button onClick={()=> setCount(count + 1)}>+{count}</button>
        { value && <button onClick={()=> setCount2(count2 + 1)}>+{count2}</button>}
        <button onClick={toggle}>toggle</button>
        <ul>
            {
                list.map(item => <li key={item.id}>{item.name}</li>)
            }
        </ul>
    </div>)
}
export default B;