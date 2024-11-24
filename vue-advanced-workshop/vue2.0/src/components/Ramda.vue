<template>
    <div>Ramda</div>
</template>
<script>
const R = require('ramda');

export default {
    mounted() {

        // 创建一个对象  
        const user = {  
            name: 'Alice',  
            age: 30,  
            address: {  
                city: 'Wonderland',  
                zip: '12345'  
            }  
        };  

        // 创建一个 Lens 来访问 'name' 属性  
        const nameLens = R.lensProp('name');  

        // 使用 Lens 访问属性  
        const name = R.view(nameLens, user); // 'Alice'  
        // console.log(name);  

        // 使用 Lens 修改属性  
        const updatedUser = R.set(nameLens, 'Bob', user);  
        // console.log(updatedUser, updatedUser === user); // { name: 'Bob', age: 30, address: { city: 'Wonderland', zip: '12345' } }
    
        // 创建一个 Lens 来访问 'address' 属性 
        const addressLens = R.lensProp('address');  

        // 创建一个 Lens 来访问 'city' 属性  
        const cityLens = R.lensProp('city');  

        // 组合 Lens  
        const cityAddressLens = R.compose(addressLens, cityLens);  

        // 使用组合 Lens 访问嵌套属性  
        const city = R.view(cityAddressLens, user); // 'Wonderland'  
        // console.log(city);  

        // 使用组合 Lens 修改嵌套属性  
        const updatedCityUser = R.set(cityAddressLens, 'New Wonderland', user);  
        // console.log(updatedCityUser);  
        // { name: 'Alice', age: 30, address: { city: 'New Wonderland', zip: '12345' } }

        // 创建一个 Lens 来访问 'zip' 属性  
        const zipLens = R.lensProp('zip');  

        // 使用 Lens 修改嵌套属性  
        const updatedZipUser = R.set(R.compose(addressLens, zipLens), '54321', user);  
        // console.log(updatedZipUser);  
        // { name: 'Alice', age: 30, address: { city: 'Wonderland', zip: '54321' } }


        class Point {  
            constructor(x, y) {  
                this.x = x;  
                this.y = y;  
            }  

            equals(other) {  
                return other instanceof Point && this.x === other.x && this.y === other.y;  
            }  
        }  

        // 创建值对象  
        const point1 = new Point(1, 2);  
        const point2 = new Point(1, 2);
        point1.x = 10;
        console.log(point1.equals(point2), point1.x); // true

    }
}
</script>
