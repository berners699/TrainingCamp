import { ArrayMethods } from "./arr";
export function observer(data) {
  //   console.log("---观测---", data);
  //1. 判断
  if (typeof data !== "object" || data == null) {
    return data;
  }
  // 1对象通过一个类
  return new Observer(data);

  //2. 数组
}
class Observer {
  constructor(value) {
    // 判断是数组或对象
    if (Array.isArray(value)) {
      value.__proto__ = ArrayMethods;
      // 如果是数组对象
      this.observeArray(value);
    } else {
      this.walk(value);
    }
  }
  walk(data) {
    let keys = Object.keys(data);
    for (let i = 0; i < keys.length; i++) {
      // 对我们的每个属性进行劫持
      let key = keys[i];

      let value = data[key];
      //   console.log("----key-----", data, key, value);
      defineReactive(data, key, value);
    }
  }
  observeArray() {}
}

// 对对象中的属性进行劫持
function defineReactive(data, key, value) {
  observer(value); // 深度劫持
  Object.defineProperty(data, key, {
    get() {
      console.log("----获取到了-----");
      return value;
    },
    set(newValue) {
      if (newValue === value) return;
      observer(value); // 设置的时候进行检测
      value = newValue;
    },
  });
}

/*
总结: (1).对象劫持
在vue2中通过object.defineProperty 对数据进行劫持，它只能对对象中的一个属性。
通过遍历进行第一层属性进行劫持，
还要通过递归对深层次属性进行劫持，
并且在触发 set 的时候继续进行劫持

(2)数组劫持
通过函数劫持，重写了数组
*/
