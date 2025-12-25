const eventloop = {
    queue: [],
    loop() {
        if (this.queue.length) {
            var callback = this.queue.shift();
            callback();
        }
        setTimeout(this.loop.bind(this), 50);
    },

    add(callback) {
        // 将回调函数添加到队列中
        this.queue.push(callback)
    }
}
eventloop.loop();

setTimeout(() => {
    eventloop.add(function () {
        console.log(1)
    })
}, 500)

setTimeout(() => {
    eventloop.add(function () {
        console.log(2)
    })
}, 800)