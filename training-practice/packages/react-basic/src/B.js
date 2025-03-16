import {useContext} from 'react';
import msgContext from './MyContext';
function B({aname}) {
    const msg = useContext(msgContext);
    return (<div>B组件, {aname}{msg}</div>)
}
export default B;