(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Vue = factory());
})(this, (function () { 'use strict';

  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : String(i);
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
    }
  }
  function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", {
      writable: false
    });
    return Constructor;
  }

  // 重写数组
  //1、获取原来的数组方法
  var oldArrayProtoMethods = Array.prototype;
  //2、继承
  var ArrayMethods = Object.create(oldArrayProtoMethods);
  //3、劫持
  var methods = ["push", "pop", "unshift", "shift", "splice"];
  methods.forEach(function (method) {
    ArrayMethods[method] = function () {
      console.log("----劫持数组----");
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      var result = oldArrayProtoMethods[method].apply(this, args);
      return result;
    };
  });

  function observer(data) {
    //   console.log("---观测---", data);
    //1. 判断
    if (_typeof(data) !== "object" || data == null) {
      return data;
    }
    // 1对象通过一个类
    return new Observer(data);

    //2. 数组
  }
  var Observer = /*#__PURE__*/function () {
    function Observer(value) {
      _classCallCheck(this, Observer);
      // 判断是数组或对象
      if (Array.isArray(value)) {
        value.__proto__ = ArrayMethods;
        // 如果是数组对象
        this.observeArray(value);
      } else {
        this.walk(value);
      }
    }
    _createClass(Observer, [{
      key: "walk",
      value: function walk(data) {
        var keys = Object.keys(data);
        for (var i = 0; i < keys.length; i++) {
          // 对我们的每个属性进行劫持
          var key = keys[i];
          var value = data[key];
          //   console.log("----key-----", data, key, value);
          defineReactive(data, key, value);
        }
      }
    }, {
      key: "observeArray",
      value: function observeArray() {}
    }]);
    return Observer;
  }(); // 对对象中的属性进行劫持
  function defineReactive(data, key, value) {
    observer(value); // 深度劫持
    Object.defineProperty(data, key, {
      get: function get() {
        console.log("----获取到了-----");
        return value;
      },
      set: function set(newValue) {
        if (newValue === value) return;
        observer(value); // 设置的时候进行检测
        value = newValue;
      }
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

  function initState(vm) {
    var opts = vm.$options;
    if (opts.props) ;
    if (opts.data) {
      initData(vm);
    }
    if (opts.watch) ;
    if (opts.computed) ;
    if (opts.methods) ;
  }
  // 对data初始化
  function initData(vm) {
    /*
      1、对象
      2、函数
      */
    var data = vm.$options.data;
    data = vm._data = typeof data === "function" ? data.call(vm) : data;
    // data数据进行劫持
    observer(data);
  }

  function initMixin(Vue) {
    Vue.prototype._init = function (options) {
      var vm = this;
      vm.$options = options;
      //初始化状态
      initState(vm);
    };
  }

  function Vue(options) {
    this._init(options);
  }
  initMixin(Vue);

  return Vue;

}));
//# sourceMappingURL=vue.js.map
