// 上面是用cpu在绘制图片，把对应的位置添上颜色。这样做尽管cpu运行的很快，
// 但我们需要串行的绘制每个像素点。
// gpu 也可以处理上面的场景。在网页上应用的方式有opengl, webgl
// 通过gpu 绘制每个点，gpu的并行数可以是几千几万个一起绘制，
// gpu 里面不可以执行js, 不管用的c++，python，js,想利用gpu实现opengl, webgl,
// 都要使用 glsl 这门语言。它以字符串的形式进行编译。glsl 写出的程序叫做 shader
// 

// gl 的webgl的应用
// 跑 webgl
// glsl
// 顶点着色器, 把图片切成不同的部分

let PNG = require('pngjs').PNG;
let fs = require('fs');
let newPng = new PNG({
    colorType: 2,
    height: 100,
    width: 100,
    bgColor: {
        red: 255,
        green: 0,
        blue: 0
    }
})
// console.log('----newPng---', newPng.data)

var width = 100
var height = 100
var gl = require('gl')(width, height, { preserveDrawingBuffer: true })

var vertShader = gl.createShader(gl.VERTEX_SHADER);
gl.shaderSource(vertShader, `
    attribute vec4 a_Position;
    void main(){
        gl_Position = a_Position;
    }
`)
gl.compileShader(vertShader);
// 片元着色器，完成绘制
var fragShader = gl.createShader(gl.FRAGMENT_SHADER);
// gl.shaderSource(fragShader, `
//     void main(){
//         gl_FragColor = vec4(1.0, 0.0, 1.0, 1.0);
//         if(gl_FragCoord.x > 10.0 && gl_FragCoord.x < 50.0 && gl_FragCoord.y > 10.0 && gl_FragCoord.y < 50.0){
//             gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0);
//         }
//     }
// `);
// linear-gradient(bule, red)
// gl.shaderSource(fragShader, `
//     void main(){
//         gl_FragColor = vec4(1.0 - gl_FragCoord.y / 100.0, 0.0, gl_FragCoord.y / 100.0, 1.0);
//     }
// `);
// opengl 如何实现对角的渐变色
// gl.shaderSource(fragShader, `
//     precision mediump float;
//     void main(){
//         float x = gl_FragCoord.x - 50.0;
//         float y = gl_FragCoord.y - 50.0;
//         float d = sqrt(x * x + y * y);
//         float t = cos(atan(y,x) - 3.1415926 * 0.25) * d + 50.0 * cos(3.1415926 * 0.25);
//         gl_FragColor = vec4(1.0 - t / 100.0 , 0.0, t / 100.0, 1.0);
//     }
// `);
// 
gl.shaderSource(fragShader, `
    precision mediump float;
    uniform float angle;
    void main(){
        float x = gl_FragCoord.x - 50.0;
        float y = gl_FragCoord.y - 50.0;
        float d = sqrt(x * x + y * y);
        float t = cos(atan(y,x) - 3.1415926 * 0.25) * d + 50.0 * cos(3.1415926 * 0.25);
        gl_FragColor = vec4(1.0 - t / 100.0 , 0.0, t / 100.0, 1.0);
    }
`);
gl.compileShader(fragShader);
// 创建程序对象
var glProgram = gl.createProgram();
gl.attachShader(glProgram, vertShader);
gl.attachShader(glProgram, fragShader);
gl.linkProgram(glProgram);
gl.useProgram(glProgram);

//
var a_PointSize = gl.getAttribLocation(glProgram, 'a_PointSize');
gl.vertexAttrib1f(a_PointSize, 30.0);

var angle = gl.getAttribLocation(glProgram, 'angle');
gl.uniform1f(angle, 0.5);

// 1.创建缓存区对象
var vertexBuffer = gl.createBuffer();
// 2.绑定缓存区对象（表明了缓存区对象的用途）
gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
// 3.向缓存区对象写入数据
var tempData = new Float32Array([
    -1, -1,
    -1, 1,
    1, 1,
    1, -1,
    -1, -1
])
gl.bufferData(gl.ARRAY_BUFFER, tempData, gl.STATIC_DRAW);
// 4. 获取变量存储位置
var a_Position = gl.getAttribLocation(glProgram, 'a_Position');
// 5. 把缓存区对象分配给 a_Position 变量
gl.vertexAttribPointer(a_Position, 2, gl.FLOAT, false, 0, 0);
// 6. 连接缓冲区对象和 a_Position 变量
gl.enableVertexAttribArray(a_Position);
gl.drawArrays(gl.TRIANGLE_STRIP, 0, 5);

var pixels = new Uint8Array(width * height * 4)
gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

newPng.data = pixels;
//newPng.pack().pipe(fs.createWriteStream('./webgl.png'));
//newPng.pack().pipe(fs.createWriteStream('./webgl_linear.png'));
//newPng.pack().pipe(fs.createWriteStream('./webgl_linear_dj.png'));
newPng.pack().pipe(fs.createWriteStream('./webgl_linear_dj2.png'));