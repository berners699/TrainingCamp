//import {PNG} from 'pngjs';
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
// for(let i=0; i<20000; i++) {
//     newPng.data[i] = 255;
// }
drawRect(10, 10, 50, 50, [255, 255, 0, 255])
newPng.pack().pipe(fs.createWriteStream('./tmp.png'))
function drawRect(x1, y1, x2, y2, color) {
    for (let i = x1; i <= x2; i++) {
        for (let j = y1; j <= y2; j++) {
            newPng.data[(j * 100 + i) * 4] = color[0];
            newPng.data[(j * 100 + i) * 4 + 1] = color[1];
            newPng.data[(j * 100 + i) * 4 + 2] = color[2];
            newPng.data[(j * 100 + i) * 4 + 3] = color[3];
        }
    }
}
//newPng.data[450] = 255;
//newPng.pack().pipe(fs.createWriteStream('./tmp.png'))
// Create context
var width = 100
var height = 100
var gl = require('gl')(width, height, { preserveDrawingBuffer: true })

//Clear screen to red
gl.clearColor(1, 1, 0, 1)
gl.clear(gl.COLOR_BUFFER_BIT)

//Write output as a PPM formatted image
var pixels = new Uint8Array(width * height * 4)
gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

newPng.data = pixels;
newPng.pack().pipe(fs.createWriteStream('./tmpgl2.png'))

