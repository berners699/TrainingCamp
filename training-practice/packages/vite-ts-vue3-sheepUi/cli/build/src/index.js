"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// commander 可以用来创建一些命令，用它的api可以注册一些命令
// 接口，这些接口可以让用户来跟nodejs交互时，可传入参数。
var commander_1 = require("commander");
// 创建一个命令对象
var cmd = new commander_1.Command();
// 引入命令函数
var create_1 = require("../command/create");
// 注册一个命令、参数，以及用户传入之后的回调函数
// $ tsnd index.ts create --type component
cmd.command('create')
    .description('创建一个组件模板或配置文件')
    // 添加命令参数-t | --type,<type>表明为可选参数
    .option('-t, --type <type>', '创建类型，可选值：component,lib-entry')
    // 注册回调函数
    .action(create_1.onCreate);
// 执行命令行参数的解析
cmd.parse();
