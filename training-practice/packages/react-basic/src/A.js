function A({getAName}) {
    const AName = 'Aname'
    return (<div>
        A组件
        <button onClick={() => getAName(AName)}>send</button>
    </div>);
}
export default A;