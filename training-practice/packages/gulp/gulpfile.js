const gulp = require('gulp');
const autoprefixer = require('gulp-autoprefixer');
const sass = require('gulp-sass')(require('sass'));
const webserver = require('gulp-webserver')
const gulpFileInclude = require('gulp-file-include');

// const imagemin = require('gulp-imagemin');
// 1. 创建一个打包 css 的任务
// gulp@3 的标准书写语法
// gulp.task('cssHandler', function() {
//     // 需要捕获到该任务的结束，需要用到 return 语句
//     return gulp.src('src/css/*.css')
//         .pipe(require('gulp-cssmin')())
//         .pipe(gulp.dest('dist/css'))

// });

// 1. 创建一个打包 css 的任务
// gulp@4 的写法
function cssHandler() {
    return gulp.src('src/css/*.css') // 读取文件路径

        .pipe(autoprefixer())   // 自动添加浏览器前缀

        .pipe(require('gulp-cssmin')()) // 压缩 css 文件

        .pipe(gulp.dest('dist/css')) // 输出文件路径
}
// 2. 打包sass文件
function sassHandler() {
    return gulp.src('src/sass/*.scss')
        .pipe(sass())
        .pipe(autoprefixer())
        .pipe(require('gulp-cssmin')())
        .pipe(gulp.dest('dist/css'))
}

// 3. 创建一个打包 js 的任务
function jsHandler() {
    return gulp.src('src/js/*.js')
        .pipe(require('gulp-babel')({
            // babel@7, presets: ['es2015']
            presets: ['@babel/env']
        })) // 转换成 ES5 语法
        .pipe(require('gulp-uglify')()) // 压缩 js 文件
        .pipe(gulp.dest('dist/js'))
}
// 4. 创建一个打包图片的任务
function imgHandler() {
    return gulp.src('src/images/*.*')
        // .pipe(imagemin()) // 压缩图片文件
        .pipe(gulp.dest('dist/images'))
}
// 5. 创建一个打包 html 的任务
function htmlHandler() {
    return gulp.src('src/pages/*.html')
        .pipe(gulpFileInclude(
            {
                prefix: '@-@', // 引入文件的前缀
                basepath: './src/components' // 引入文件的相对路径，相对于当前文件所在的目录
            }
        )) // 引入文件

        .pipe(require('gulp-htmlmin')({
            // collapseWhitespace: true, // 折叠空白区域
            removeComments: true, // 删除注释
            removeEmptyAttributes: true, // 删除空属性,仅限用于原生属性
            collapseBooleanAttributes: true, // 折叠布尔属性，例如 checked="checked" 可以简写为 checked
            //removeOptionalTags: true, // 删除可选标签，例如 <b><i></i></b> 可以简写为 <i></i>
            removeEmptyElements: true, // 删除空元素，例如 <p></p> 可以简写为 <p/>
            removeRedundantAttributes: true, // 删除冗余属性，例如 <input type="text" id="name"> 可以简写为 <input id="name">
            removeTagWhitespace: true, // 删除标签之间的空白，例如 <p> </p> 可以简写为 <p></p>
            removeAttributeQuotes: true, // 删除属性引号，例如 <input type="text"> 可以简写为 <input type=text>
            removeStyleLinkTypeAttributes: true, // 删除 link 的 type="text/css"
            removeScriptTypeAttributes: true, // 删除 script 的 type="text/javascript"
            minifyJS: true, // 压缩内嵌js（只能压缩，不能转码）
            minifyCSS: true // 压缩内嵌 css（只能压缩，不能添加前缀）
        }))
        .pipe(gulp.dest('dist/pages'))
}
// 6. 创建一个打包字体图标的任务
function fontHandler() {
    return gulp.src('src/font/*.*')
        .pipe(gulp.dest('dist/font'))
}
// 7. 创建一个打包 video 的任务
function videoHandler() {
    return gulp.src('src/videos/*.*')
        .pipe(gulp.dest('dist/videos'))
}
// 8. 创建一个打包 audio 的任务
function audioHandler() {
    return gulp.src('src/audios/*.*')
        .pipe(gulp.dest('dist/audios'))
}
// 9. 创建一个打包第三方库的任务
function libHandler() {
    return gulp.src('src/lib/*.*')
        .pipe(gulp.dest('dist/lib'))
}
// 13. 创建一个打包文件的监听任务
function watchHandler() {
    gulp.watch('src/css/*.css', cssHandler); // 监听 css 文件的变化，变化时执行 cssHandler 任务
    gulp.watch('src/sass/*.scss', sassHandler); // 监听 scss 文件的变化，变化时执行 sassHandler 任务
    gulp.watch('src/js/*.js', jsHandler); // 监听 js 文件的变化，变化时执行 jsHandler 任务
    gulp.watch('src/images/*.*', imgHandler); // 监听图片文件的变化，变化时执行 imgHandler 任务
    gulp.watch('src/pages/*.html', htmlHandler); // 监听 html 文件的变化，变化时执行 htmlHandler 任务
    gulp.watch('src/font/*.*', fontHandler); // 监听字体图标文件的变化，变化时执行 fontHandler 任务
    gulp.watch('src/videos/*.*', videoHandler); // 监听视频文件的变化，变化时执行 videoHandler 任务
    gulp.watch('src/audios/*.*', audioHandler); // 监听音频文件的变化，变化时执行 audioHandler 任务
}
// 11.创建一个删除 dist 目录的任务
function cleanHandler() {
    return require('del')(['./dist/']); // 删除 dist 目录
}

// 12. 创建一个启动服务器的任务
function webHandler() {
    return gulp.src('./dist')
                .pipe(webserver({
                    host: 'www.gx.com', // 主机名
                    port: '8080', // 端口号
                    livereload: true, // 自动刷新
                    open: './pages/index.html', // 默认打开哪一个文件
                    proxies: [
                        { // 配置代理服务器
                            // 如果没有代理，不要写空对象
                            // 代理标识符
                            source: '/dt',
                            // 代理目标地址
                            target: 'https://www.duitang.com/napi/blog/list/by_search/'
                        }, {
                            source: '/gx',
                            target: 'http://localhost:80/server.php'
                        }, {
                            source: '/gx2',
                            target: 'http://localhost:80/'
                        }
                    ]

                }));
}
// 11 配置一个默认任务把所有任务都执行一遍
 // 使用 gulp.parallel 可以并行执行多个任务
 // 使用 gulp.series 可以串行执行多个任务
 // 这两个方法的返回值就是这个函数，所以可以直接执行这个返回值
 // 使用task 的方式创建一个 default 任务
// 方式一
// gulp.task('default', function() {
//     return gulp.parallel(cssHandler, jsHandler, imgHandler, htmlHandler, fontHandler, videoHandler, audioHandler)();
// });
// 方式二
// module.exports.default = gulp.series(gulp.parallel(cssHandler, sassHandler, jsHandler, imgHandler, htmlHandler, fontHandler, videoHandler, audioHandler), watchHandler); // 串行执行默认任务和监听任务

module.exports.default = gulp.series(
    cleanHandler, 
    gulp.parallel(cssHandler, sassHandler, jsHandler, imgHandler, htmlHandler, fontHandler, videoHandler, audioHandler), 
    webHandler,
    watchHandler
); // 并行执行所有任务和监听任务
module.exports.cleanHandler = cleanHandler;
module.exports.libHandler = libHandler;
module.exports.videoHandler = videoHandler;
module.exports.audioHandler = audioHandler;
module.exports.htmlHandler = htmlHandler;
module.exports.fontHandler = fontHandler;
module.exports.jsHandler = jsHandler;
module.exports.imgHandler = imgHandler;
module.exports.cssHandler = cssHandler;
module.exports.sassHandler = sassHandler;
module.exports.webHandler = webHandler;

