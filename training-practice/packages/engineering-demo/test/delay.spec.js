const delay = require('../src/delay')

describe('test 异步函数', () => {
  it('should delay the execution of a function', done => {
    // 提高效率,模拟时间函数
    jest.useFakeTimers()
    delay(() => {
        done();
    })
    jest.runAllTimers()
    expect(true).toBe(true)
  })
})