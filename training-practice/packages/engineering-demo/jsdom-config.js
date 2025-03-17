const jsdom = require('jsdom');
const { JSDOM } = jsdom;
// 文档对象模式就是 JSDOM 的实例
// jsdom dom仿真
const dom = new JSDOM(`<!DOCTYPE html><head/><body>Hello world</body>`, {
    url: 'http://localhost/',
    referrer: 'http://example.com/',
    contentType: 'text/html',
    userAgent: 'Mellblomenator/9000',
    includeNodeLocations: true,
    storageQuota: 10000000,
});
// 把dom模型的 window 对象绑定到 node 的全局对象上
global.window = dom.window;
global.document = window.document;
global.navigator = window.navigator;

