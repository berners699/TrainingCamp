#!/usr/bin/env node
const { program } = require('commander');
const download = require('download-git-repo');
const inquirer = require('inquirer');
const handlebars = require('handlebars');
const fs = require('fs');
// import ora from 'ora';
// import {Chalk} from 'chalk';


program
  .version('0.1.0') // -v, --version时输出版本号

// itcast init a a-name , 基于a 模板进行初始化
const templates = {
    'tpl-a': {
        'url': 'https://github.com/winter-maker/tpl-a.git',
        'downlodUrl': 'https://github.com:winter-maker/tpl-a#main',
        'description': 'a 模板'
    },
    'tpl-b': {
        'url': 'https://github.com/winter-maker/amass.git',
        'downlodUrl': 'https://github.com:winter-maker/amass#main',
        'description': 'b 模板'
    },
    'tpl-c': {
        'url': 'https://github.com/winter-maker/gitexe.git',
        'downlodUrl': 'https://github.com:winter-maker/gitexe#master',
        'description': 'c 模板'
    },
}
program
  .command('init <template> <projectName>') // -i, --init 初始化项目
  .description('初始化项目模板')
  .action((templateName, projectName)=> {
    // 下载之前做 loading 提示
    // const spinner = ora('正在下载模板...').start();
    // 根据模板名到本地并起名为 projectName
    download(templates[templateName].downlodUrl, projectName, {clone: true}, function (err) {
        if (err) {
            // spinner.fail(); //下载失败提示
            return;
        }
        // spinner.succeed(); // 下载成功提示
        // 读取模板目录下的 package.json 文件
        // 使用向导的方式采集用户输入的值
        // 使用模板引擎把用户输入的数据解析到 package.json 文件中
        // 解析完毕，把解析之后的结果重新写入 pacakge.json 文件中
        inquirer.prompt([{
            type: 'input',
            name: 'name',
            message: '请输入项目名称'
        }, {
            type: 'input',
            name: 'description',
            message: '请输入项目简介'
        }, {
            type: 'input',
            name: 'author',
            message: '请输入作者名称'
        }]).then((answers)=>{
            // 把采集到的数据解析到 package.json 文件中
            const packagePath = `${projectName}/package.json`;
            const packageContent = fs.readFileSync(packagePath, 'utf-8');
            const packageResult = handlebars.compile(packageContent)(answers);
            fs.writeFileSync(packagePath, packageResult);
            // console.log('---初始化成功---', packagePath, packageResult)

        })
        
    })
  });

program
  .command('list')
  .description('列出所有模板')
  .action( ()=> {
    for(let key in templates) {
        console.log(`${key} - ${templates[key].description}`)
    }
  });

program.parse(process.argv);
// 1. 引入 commander 模块
// 2. 创建命令对象
// 3. 调用 command 方法来定义一个命令
// 4. 调用 action 方法来定义命令执行时需要执行的代码
// 5. 调用 parse 方法来解析用户输入的参数
// 使用 Node 开发命令行工具所执行的 JS 脚本必须在顶部加上 #!/usr/bin/env node
// console.log('itcast-cli 脚手架工具');
// 1. 获取用户输入的命令, 原生获取参数的方式
// console.log(process.argv)
// 2. 根据不同的的命令执行不同的功能操作