<template>
    <div>元组</div>
</template>
<script>
const R = require('ramda');
export default {
    mounted() {
        // 二元参数的柯里化
        function curry2(fn) {
            return function(a) {
                return function(b) {
                    return fn.call(this, a, b);
                }
            };
        };
        const checkType = curry2(function(typeDef, actualType){
            if (R.is(typeDef, actualType)) {
                return actualType;
            } else {
                throw new TypeError('Type mismatch. Expected [' + typeDef + '] but found [' + typeof actualType + ']');
            }
        });
        const Tuple = function() {
            const typeInfo = Array.prototype.slice.call(arguments, 0);

            const _T = function() {

                const values = Array.prototype.slice.call(arguments, 0);

                if(values.some((val) => val === null || val === undefined)) {
                    throw new ReferenceError('Tuples may not have any null values');
                }
                if(values.length !== typeInfo.length) {
                    throw new TypeError('Tuple arity does not match its prototype');
                }
                values.map(function(val, index) {
                    this['_' + (index + 1)] = checkType(typeInfo[index])(val);
                    // console.log(typeInfo[index], val)
                    // this['_' + (index + 1)] = (typeInfo[index])(val);
                }, this);

                Object.freeze(this);
            }
            _T.prototype.values = function() {
                return Object.keys(this).map(function(k) {
                    return this[k];
                }, this);
            };
            return _T;
        };
        const Status = Tuple(Boolean, String);
        // console.log(Status)
        // trim :: String -> String
        const strim = (str) => str.replace(/^\s*|\s*$/g, '');

        // normalize :: String -> String
        const normalize = (str) => str.replace(/\-/g, '');

        // isValid :: String -> Status
        const isValid = function (str) {
            if(str.length === 0){
                return new Status(false, 'Invald input. Expected non-empty value!');
            }
            else {
                return new Status(true, 'Success!');
            }
        }
        // console.log( strim('444-44-4444') );
        // console.log( normalize(strim('444-44-4444')) );
        console.log( isValid(normalize(strim('444-44-4444'))) );
        console.log( isValid(normalize(strim('444-44-4444'))).values() );
        //-> (true, 'Success!')
    },
}
</script>
