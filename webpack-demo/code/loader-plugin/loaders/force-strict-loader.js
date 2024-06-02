const loaderUtils = require('loader-utils');
const SourceNode = require('source-map').SourceNode;
const SourceMapConsumer = require('source-map').SourceMapConsumer;
module.exports = function(content, sourceMap) {
    const useStrictPrefix = '\'use strict\';\n\n';
    if (this.cacheable) {
        this.cacheable();
    }
    // 获取和打印 options
    const options = loaderUtils.getOptions(this) || {};
    if (options.sourceMap && sourceMap) {
        const currentRequest = loaderUtils.getCurrentRequest(this);
        const node = SourceNode.fromStringWithSourceMap(
            content,
            new SourceMapConsumer(sourceMap)
        );
        node.prepend(useStrictPrefix);
        const result = node.toStringWithSourceMap({
            file: currentRequest,
        });
        const callback = this.async();
        callback(null, result.code, result.map.toJSON());
    }
    
    return useStrictPrefix + content;
}