// 上报
let host = 'cn-beijing.log.aliyuncs.com'; //主机名
let project= 'front-monitor';//工程名
let logStore = 'front-store';
const userAgent = require('user-agent');
function getExtraData() {
    return {
        title: document.title,
        url: location.href,
        timestamp: Date.now(),
        userAgent: userAgent.parse(navigator.userAgent).name

    }
}
class SendTracker {
    constructor() {
        //this.url = `${project}.${host}/logstores/${logStore}/track`;
        this.url = 'http://localhost:8081';
        this.xhr = new XMLHttpRequest;
    }
    send(data) {
        let extraData = getExtraData();
        let log = {...extraData, ...data};
        // 对象的值不能是数字
        for(let key in log) {
            if(typeof log[key] === 'number') {
                log[key] = `${log[key]}`
            }
        }
        console.log(log)
        let body = JSON.stringify(log)
        
        this.xhr.open('POST', this.url, true);
        this.xhr.setRequestHeader('x-log-apiversion', '0.6.0') //版本号
        this.xhr.setRequestHeader('x-log-bodyrawsize', body.length)//请求体大小
        this.xhr.setRequestHeader('x-log-compresstype', 'application/json')//请求体类型
        this.xhr.onload = function() {
            console.log(this.xhr.response)
        }
        this.xhr.onerror = function(error) {
            console.log(error)
        }
        this.xhr.send(body)
    }
}
export default new SendTracker();
