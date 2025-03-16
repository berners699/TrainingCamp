import { useEffect } from 'react';

function A({getAName}) {
    const AName = 'Aname'
    useEffect(() => {
        const timer = setInterval(() => {
            console.log('---定时器进行中----')
        }, 1000);
        return () => {
            // 清除副作用
            clearInterval(timer)
            console.log('---定时器清除----')
        }
    }, [])
    return (<div>
        A组件
        <button onClick={() => getAName(AName)}>send</button>
    </div>);
}
export default A;