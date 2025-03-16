const Spritesmith = require('spritesmith');
const fs = require('fs');
const path = require('path');

module.exports = function (source) {
    // 异步loader
    const callback = this.async();
    // 匹配图片路径
    //console.log('--imgs6666--')
    // 匹配url开头?__sprite 结尾的图片路径
    const imgs = source.match(/url\((\S*)\?__sprite/g);
    const matchedImgs = [];
    //console.log('--imgs-', imgs)
    for (let i = 0; i < imgs.length; i++) {
        const img = imgs[i].match(/url\((\S*)\?__sprite/)[1];
        // console.log(11111111, path.join(__dirname, img))
        matchedImgs.push(path.join(__dirname, img));
        //matchedImgs.push(img);
    }
    //console.log('--matchedImgs-', matchedImgs)
    Spritesmith.run({ src: matchedImgs }, (err, result) => {
        // 把资源写入到sprite.png中
        console.log(result, source)
        fs.writeFileSync(path.join(process.cwd(), 'dist/sprite.png'), result.image);
        // 把样式替换成sprite.png的路径
        source = source.replace(/url\((\S*)\?__sprite/g, (item) => {
            const img = item.match(/url\((\S*)\?__sprite/)[1];
            const abs = path.join(__dirname, img)
            const value = result.coordinates[abs]
            console.log('--absabs---', img, value, `url("dist/sprite.png") no-repeat ${value.x} ${value.y} / ${value.width} ${value.height}`)
            // console.log('--img---', img, abs)
            return `url("dist/sprite.png") no-repeat ${value.x} ${value.y} / ${value.width} ${value.height}`
        });
        console.log('source', source);
        fs.writeFileSync(path.join(process.cwd(), 'dist/index.css'), source);

        callback(null, source);
        // console.log('sprite.png生成成功');
    })
}
