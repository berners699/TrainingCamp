export const count = 3;

if (import.meta.hot) {
    import.meta.hot.accept((newModule) => {
        console.log(newModule.count);
        if (newModule.count === count) {
            console.log('模块热更新成功！', newModule);
        }
    });
}
