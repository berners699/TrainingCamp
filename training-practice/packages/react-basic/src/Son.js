function Son(props) {
    // props是父组件传递给子组件的数据对象
    console.log(props);
    return (
        <div>我是子组件 {props.name} {props.children}</div>
    )
}
export default Son;