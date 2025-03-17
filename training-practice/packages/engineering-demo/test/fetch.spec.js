const {getData} = require('../src/fetch')
const axios = require('axios')

jest.mock('axios')
describe('fetch', () => {
  it('should return data', async () => {
    axios.get.mockResolvedValueOnce({data: {data: 'data'}})
    axios.get.mockResolvedValueOnce({data: {data: 'value'}})
    const result = await getData()
    const result2 = await getData()
    expect(result).toEqual({data: {data: 'data'}})
    expect(result2).toEqual({data: {data: 'value'}})
  })
  it('fn', ()=> {
    const mockFn = jest.fn()
    mockFn()
    expect(mockFn).toBeCalled()
  })
})
