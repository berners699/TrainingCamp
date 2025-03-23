import { getOnlyKey } from "@/utils";

// 默认画布配置 {
const defaultCanvas = {
    // 页面样式
    style: {
        width: 320,
        height: 568,
        backgroundColor: "#fff",
        backgroundImage: "",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        boxSizing: "content-box",
    },
    // 组件
    cmps: []
};

// 状态
export default class Canvas {
    constructor(_canvas = defaultCanvas) {
        this.canvas = _canvas;
        this.listeners = [];
        this.selectedCmpIndex = null;
    }
    // get
    getCanvas = ()=> {
        return {...this.canvas};
    }

    getCanvasCmps = ()=> {
        return [...this.canvas.cmps]
    }

    getSelectedCmpIndex = ()=> {
        return this.selectedCmpIndex;
    }
    getSelectedCmp = ()=> {
        const cmps = this.getCanvasCmps(); 
        return cmps[this.selectedCmpIndex];
    }
    setSelectedCmpIndex = (index)=> {
        if (this.selectedCmpIndex === index) return;

        this.selectedCmpIndex = index;
        this.updateApp();
    }
    // set
    setCanvas = (_canvas)=> {
        Object.assign(this.canvas, _canvas);
    }
    // 新增组件
    addCmp = (_cmp)=> {
        const cmp = { key: getOnlyKey(), ..._cmp }
        // 1. 更新画布组件
        this.canvas.cmps.push(cmp);
        // 2.选中新增的组件为选中组件
        this.selectedCmpIndex = this.canvas.cmps.length - 1;
        // this.setSelectedCmpIndex(this.canvas.cmps.length - 1)
        // 3.组件去做更新
        this.updateApp();
    }
    updateSelectedCmp = (newStyle, newValue)=> {
        const selectedCmp = this.getSelectedCmp();
        if (newStyle) {
            this.canvas.cmps[this.getSelectedCmpIndex()].style = { ...selectedCmp.style, ...newStyle }
        }

        if (newValue !== undefined) {
            this.canvas.cmps[this.getSelectedCmpIndex()].value = newValue
        }
        //  更新组件 
        this.updateApp();
    }
    updateCanvasStyle = (newStyle)=> {
        this.canvas.style = {
            ...this.canvas.style,
            ...newStyle
        }
        console.log("this", this.canvas.style); //sy-log
        this.updateApp();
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
            getSelectedCmp: this.getSelectedCmp,
            getCanvasCmps: this.getCanvasCmps,
            updateCanvasStyle: this.updateCanvasStyle,
            updateSelectedCmp: this.updateSelectedCmp,
            getSelectedCmpIndex: this.getSelectedCmpIndex,
            setSelectedCmpIndex: this.setSelectedCmpIndex,
        }
        return obj;
    }
}

