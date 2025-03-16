
import { useState, useRef } from 'react';
import _ from 'lodash-es';
import classNames from 'classnames';
import './App.css';
import Son from './Son';
import msgContext from './MyContext';
const message = "Hello, world!";
// 定义组件
function Button() {
  return <button>click me</button>;
}
// const Input = () => <input type="text" />;
const list = [
  { 'name': 'xiaoming', 'age': 18 },
  { 'name': 'xiaohong', 'age': 20 },
  { 'name': 'xiaohua', 'age': 22 },
  { 'name': 'xiaolan', 'age': 24 },
  { 'name': 'xiaobai', 'age': 26 },
]
const tab = [
  { 'name': '最新', 'path': 'new' },
  { 'name': '最热', 'path': 'hot' }
]
function App() {
  const [value, setValue] = useState('');
  const [type, setType] = useState('new')
  const [count, setCount] = useState(0);
  const [form, setForm] = useState({
    name: 'xiaoming'
  });
  const [comment, setComment] = useState(list);
  const [msg, setMsg] = useState('this is msg from app');

  const handleClick = () => {
    setCount(count + 1);
  };
  const handleForm = () => {
    // form.name = 'xiaoniu'
    setForm({
      ...form,
      name: 'xiaoniu'
    });
  };
  const addItem = () => {
    setComment([...comment, { name: 'xiaozhang', age: 28 }]);
  };
  const delItem = (index, e) => {
    // console.log(index)
    setComment(comment.filter((item, i) => index !== i));
  };
  const handleTab = (path) => {
    console.log(path);
    setType(path);
    // 基于列表排序
    if (path === 'hot') {
      setComment(_.orderBy(comment, ['age'], ['desc']));
      // setComment(comment.sort((a, b) => a.age - b.age));
    } else {
      setComment(_.orderBy(comment, ['age'], ['asc']));
      //setComment(comment.sort((a, b) => b.age - a.age));
    }
  }
  const inputRef = useRef(null);
  const getDOM = () => {
    console.log(inputRef.current);
  }
  const name = 'this is app name'
  const getMsg = (msg) => {
    setMsg(msg);
    console.log('---子组件传递过来的-----', msg)
  }
  
  return (
    <div className="App">
      <nav>
        {
          tab.map((item, index) =>
            <div
              key={index}
              onClick={() => handleTab(item.path)}
              // className={type === item.path ? 'tabactive' : ''}
              className={classNames({
                'tabactive': type === item.path
              })}
            >
              {item.name}
            </div>
          )
        }
      </nav>
      this is app
      {message}
      <input type="text" value={value} onChange={(e) => setValue(e.target.value)} ref={inputRef} />
      <button onClick={getDOM}>获取dom</button>
      <div>{value}</div>
      <Button />
      <button onClick={handleClick}>修改count</button>
      <div>{count}</div>
      <button onClick={handleForm}>修改form</button>
      <div style={{ color: 'green' }} className="bg">{form.name}</div>
      <ul>
        {
          comment.map((item, index) =>
            <li key={index}>
              名称{item.name} --- 年龄{item.age}
              <button
                onClick={(e) => delItem(index, e)}
                className="delstyl"
              >
                删除
              </button>
            </li>)
        }
      </ul>
      <button onClick={addItem}>增加</button>
      <msgContext.Provider value={msg}>
        <Son
          name={name}
          age={18}
          isTrue={false}
          list={[1, 2, 3, 4]}
          obj={{ name: '111' }}
          cb={() => console.log(123)}
          jsx={<span>jsx</span>}
          onGetSonMsg={getMsg}
        >
          <span>特殊的prop-children</span>
        </Son>
      </msgContext.Provider>
      
    </div>
  );
}

export default App;
