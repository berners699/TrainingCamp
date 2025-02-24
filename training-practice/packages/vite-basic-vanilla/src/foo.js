export const foo = () => {
    console.log('foo works!!!!!!！!！!！!!!@@');
};

let cache = {
    amount: 0
};

if (import.meta.hot) {
    import.meta.hot.dispose(() => {
        console.log('disposed!');
        if (timer) clearInterval(timer)
    });

    // 缓存上次的热更新数据，以便下次热更新时使用
    cache = import.meta.hot.data.cache = {
        amount: import.meta.hot.data.cache?.amount || 0
    }
}
// let timer = setInterval(() => {
//     cache.amount++;
//     console.log('mout', cache.amount);
// }, 1000);

export {
    cache
}
