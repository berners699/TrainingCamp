const xhr = new XMLHttpRequest();

xhr.open('GET', '/dt/?include_fields=like_count%2Csender%2Calbum%2Cmsg%2Creply_count%2Ctop_comments&kw=%E7%BE%8E%E9%A3%9F&start=48&_=1744559081419');

xhr.send();

xhr.onload = function () {
    console.log(JSON.parse(xhr.responseText));
};
