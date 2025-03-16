const fs = require('fs');
const path = require('path');
const { runLoaders } = require('loader-runner');

runLoaders(
    {
        resource: './loaders/index.css',
        loaders: [path.resolve(__dirname, './loaders/sprite-loader')],
        readResource: fs.readFile.bind(fs)
    },
    function (err, result) {
        if (err) return console.log(err);
        // console.log('result:', result);
    }
);