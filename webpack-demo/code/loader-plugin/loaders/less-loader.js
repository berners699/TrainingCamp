const less = require('less');

function loader(source) {
    const callback = this.async();
    less.render(source, (err, output) => {
        const {css, map} = output;
        callback(null, css, map);
    });
}
module.exports = loader;
