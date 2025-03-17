const { generateDiv } = require('../src/dom')
require('../jsdom-config')

describe('dom 测试', () => {
    it('测试dom', () => {
        generateDiv()
        expect(document.getElementsByClassName('c1').length).toBe(1)
    })
})