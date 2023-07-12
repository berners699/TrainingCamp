import {wordAnalysis} from '../lexicalAnalysis/quadricOperation.js'
describe('四则运算', ()=> {
    
    // it('词法分析', ()=>{
    //     let str = "1+(2-3)*4/6";
    //     expect(wordAnalysis(str).length).toBe(2)
    // })
    it('语法分析', ()=>{
        let str = "1+(2-3)*4/6";
        str = "2 + 3 * 5";
        str = '2 * (3 + 4)'
        wordAnalysis(str)
    })
})