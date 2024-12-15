const { SyncHook } = require('tapable');

const hook = new SyncHook(['arg1', 'arg2', 'arg3']);

hook.tap('hook1', (arg1, arg2, arg3) => {
    console.log('hook1', arg1, arg2, arg3);
})

hook.call('hello', 'world', 123);
