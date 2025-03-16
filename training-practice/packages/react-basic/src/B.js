import {useContext, useEffect, useState} from 'react';
import msgContext from './MyContext';
const URL = 'http://geek.itheima.net/v1_0/channels';
function B({aname}) {
    const msg = useContext(msgContext);
    // 创建个状态
    const [list, setList] = useState([])
    useEffect(() => {
        // 额外的操作，获取频道列表
        fetch(URL).then(res => res.json()).then(data => {
            setList(data.data.channels)
        })
    }, [])
    return (<div>
        B组件, {aname}{msg}
        <ul>
            {
                list.map(item => <li key={item.id}>{item.name}</li>)
            }
        </ul>
    </div>)
}
export default B;