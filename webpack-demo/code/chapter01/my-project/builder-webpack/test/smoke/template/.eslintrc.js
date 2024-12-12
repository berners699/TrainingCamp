module.exports = {
    "parser": "babel-eslint", // 解析器
    "extends": "airbnb", // 集成 airbnb 的规则
    "rules": { // 自定义规则，对照 airbnb 的规则，需要修改的
        "semi": "error",
        "indent": ["error", 4]
    },
    "env": { // 启动的环境，它会知道哪些全局变量是存在的
        "browser": true,
        "node": true
    }
}