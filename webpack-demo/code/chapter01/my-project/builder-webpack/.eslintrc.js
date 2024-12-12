module.exports = {
    "parser": "babel-eslint", // 解析器
    "extends": "airbnb-base", // 集成 airbnb-base 的规则
    "env": { // 启动的环境，它会知道哪些全局变量是存在的
        "browser": true,
        "node": true
    }
}