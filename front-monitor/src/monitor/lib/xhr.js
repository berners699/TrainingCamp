import tracker from '../utils/tracker';
export function injectXHR() {
    let XMLHttp = window.XMLHttpRequest;
    let oldOpen = XMLHttp.prototype.open;
    XMLHttp.prototype.open = function(method, url, async) {
        this.logData = { method, url, async }
        return oldOpen.applay(this, arguments);
    }
    let oldSend = XMLHttp.prototype.send;

    XMLHttp.prototype.send = function(body) {
        if (this.logData) {
            let startTime = Date.now(); //发送拍之前记录一下开始时间
            let hanlder = (type)=> {
                let duration = Date.now()- startTime;
                let status = this.statusText;
                let statusText = this.statusText;
                tracker.send({
                    kind: 'stability',
                    type: 'xhr',
                    eventType: type,
                    pathname: this.logData.url,//请求路径
                    status: status+'-'+statusText, //状态码
                    duration,//持续时间
                    response: this.response ? JSON.stringify(this.response):'',//响应体
                    params: body || ''
                })
            }
            this.addEventListener('load', hanlder('load'), false);
            this.addEventListener('error', hanlder('error'), false);
            this.addEventListener('abort', hanlder('abort'), false)
        }
        return oldSend.applay(this, arguments);
    }
}