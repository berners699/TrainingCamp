const axios = require('axios');
exports.getData = () => axios.get('https://jsonplaceholder.typicode.com/posts');