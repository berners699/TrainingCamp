const add = require('../src/add.js');

// 测试单元,一组测试
describe('test add fn', () => {
    // 测试用例
    it('1+2=3', () => {
        // 断言,期望值与实际值相等
        expect(add(1, 2)).toBe(3);
    })
    //
    it('1+2=4', () => {
        expect(add(1, 2)).not.toBe(4);
    })
    // 
    it('0+0=0', () => {
        expect(add(0, 0)).toBe(0);
    })
})