import axios from 'axios'
const service = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_URL,
    timeout: 15000
})
// axios实例的拦截请求
service.interceptors.request.use(config => {
    return config

}, error=>{
    return Promise.reject(error)
})

// axios实例的拦截响应
service.interceptors.response.use(config => {
    return config

}, error=>{
    return Promise.reject(error)
})

export default service;
