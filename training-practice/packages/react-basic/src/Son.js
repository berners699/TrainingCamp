function Son(props) {
    // props是父组件传递给子组件的数据对象
    console.log(props);
    const sonMsg = 'this is son msg'
    return (
        <div>我是子组件 {props.name} {props.children}
            <button onClick={() => props.onGetSonMsg(sonMsg)}>传递数据给父组件</button>
        </div>
    )
}
export default Son;