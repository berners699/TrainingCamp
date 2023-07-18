const {expressionParse} = require('../js/grammar');
describe('parse', ()=>{
    it('literal', ()=>{
        const str = "'fanfan'";
        const list = expressionParse(str);
        console.log('---list---', list);
    })
})
