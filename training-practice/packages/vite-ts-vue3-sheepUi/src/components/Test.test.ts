import Test from './Test'
import { render } from '@testing-library/vue'
test('test.tsx should work', ()=> {
    // 渲染组件
    const { getByText } = render(Test);
    // assert output
    // 既是查询也是断言
    getByText('test: 0')
})