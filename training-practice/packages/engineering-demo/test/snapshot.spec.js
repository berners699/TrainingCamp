const { generateDiv } = require('../src/dom');

require('../jsdom-config')
describe('快照测试', () => {
  it('should generate a div', () => {
    generateDiv();
    expect(document.getElementsByClassName('c1')).toMatchSnapshot();
  });
});