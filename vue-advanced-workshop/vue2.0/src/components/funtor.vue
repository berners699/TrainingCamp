<template>
    <div>
        柯里化|偏函数|thunk
    </div>
</template>
<script>
export default {
    data() {return {}},
    mounted() {
        function test(a,b,c,d){
            console.log('currying-test,,',a,b,c,d);
            return 'test函数执行完毕'
        }
        let handle = this.currying(test);
        // let res = handle(1)(2)(3)(4);// 调用的参数个数达到了test的参数个数，执行test函数
        // console.log('----', res);// 否则返回一个函数，继续调用
        function fn(a, cb){
            cb(a);
        }
        const ft = this.thunk(fn);
        console.log('ft-test', ft);
        ft(10)(function (a) {
            console.log('thunk-test', a);
        });
    },
    methods: {
        // 柯里化
        currying(fn, args) {
            let len = fn.length;
            args = args || [];
            return (...rest)=> {
                let _args = args.concat(rest);
                console.log(len, _args, args)
                return _args.length >= len ? fn.apply(this, _args) : this.currying.call(this, fn, _args);
            };
        },
        // 偏函数
        partial(fn, ...out) {
            return function(...current) {
                return fn.apply(this, out.concat(current));
            }
        },
        // thunk
        thunk(fn) {
            return function (...args) {
                return function (applyArgs) {
                    return fn.apply(this, args.concat(applyArgs));
                };
            };
        },
      
    
    }

}
</script>
