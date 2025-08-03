"use strict";
// Spread and rest operator
Object.defineProperty(exports, "__esModule", { value: true });
// spread:
let arr1 = ["a", "b", "c"];
let arr2 = ["d", "e", "f"];
let newArr = [...arr1, ...arr2];
console.log(newArr); //output: [ 'a', 'b', 'c', 'd', 'e', 'f' ]
let obj1 = {
    name: "ratan lal",
    age: 20
};
let obj2 = {
    ...obj1,
    name: "zain", //changing existing property
    email: "ratanLal@gmail.com" //adding new property
};
console.log(obj2); //output: { name: 'zain', age: 20, email: 'ratanLal@gmail.com' }
// rest:
function add(a, b, c, ...rest) {
    // console.log(rest) //output: [ 4, 5, 6, 7, 8, 9, 10 ]
    return a + b + c + rest[0]; //will add starting four elements
}
console.log(add(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)); //Output: 10
