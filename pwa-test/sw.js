const CACHE_NAME = "pwa";
self.addEventListener("install", event => {
    self.skipWaiting(); // 跳过等待
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            // 在安装 service worker时，将相关资源进行缓存
            cache.addAll([
                "./",
                "./index.html",
                "./custom404.html",
                "./images/qrcode.png"
            ]);
        })
    );
});
self.addEventListener("fetch", event => {
    // 网络层拦截图片
    console.log(event, event.request)
    if (/intro\.jpeg$/.test(event.request.url)) {
        return event.respondWith(fetch("./images/qrcode.png"));
    }
    // 对访问响应的404页面进行拦截，并展示 custom404.html
    if (event.request.mode == "navigate") {
        return event.respondWith(
            fetch(event.request).then(res => {
                if (res.status == 404) {
                    return fetch("./custom404.html")
                }
                return res;
            }).catch(() => {
                // 离线状态下的处理
                return caches.open(CACHE_NAME).then(cache => {
                    // 从 cache 里面取资源
                    return cache.match(event.request).then(response => {
                        if (response) {
                            return response
                        }
                        return cache.match("./custom404.html")
                    })
                })
            })

        );
    }
})

self.addEventListener("activate", event => {
    clients.claim(); // 立即受控
});
