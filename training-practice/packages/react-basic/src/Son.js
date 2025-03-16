function Son(props) {
    // props是父组件传递给子组件的数据对象

    return (
        <div>我是子组件 {props.name}</div>
    )
}
export default Son;