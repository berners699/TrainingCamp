import { getOnlyKey } from "../utils";
import { useRef } from "react";

// 默认画布配置 {
const defaultCanvas = {
    // 页面样式
    style: {
        width: 320,
        height: 568,
        backgroundColor: "#ffffff00",
        backgroundImage: "",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        boxSizing: "content-box",
    },
    // 组件
    cmps: [],

    // 仅用于测试
    cmps: [
        {
            key: getOnlyKey(),
            desc: "文本",
            value: "文本",
            style: {
                position: "absolute",
                top: 0,
                left: 0,
                width: 100,
                height: 30,
                fontSize: 12,
                color: "red",
            },
        },
    ],
};

// 状态
export default class Canvas {
    constructor(_canvas = defaultCanvas) {
        this.canvas = _canvas;
        this.listeners = [];
    }
    // get
    getCanvas = ()=> {
        return {...this.canvas};
    }

    getCanvasCmps = ()=> {
        return [...this.canvas.cmps]
    }

    // set
    setCanvas = (_canvas)=> {
        Object.assign(this.canvas, _canvas);
    }

    addCmp = (_cmp)=> {
        const cmp = { key: getOnlyKey(), ..._cmp }
        // 1. 更新画布组件
        this.canvas.cmps.push(cmp);
        // 2.组件去做更新
        this.updateApp();
        console.log('--this.canvas----', this.canvas)
    }
    updateApp = ()=> {
        // 组件去做更新
        this.listeners.forEach(listener => listener());
    }
    // 订阅
    subscribe = (listener)=> {
        this.listeners.push(listener);
        return ()=> {
            // 取消订阅
            this.listeners = this.listeners.filter(item => item !== listener);
        }
    }
    getPublicCanvas = ()=> {
        const obj = {
            addCmp: this.addCmp,
            subscribe: this.subscribe,
            getCanvas: this.getCanvas,
            getCanvasCmps: this.getCanvasCmps
        }
        return obj;
    }
}

