"use strict";
// DESTRUCTURING:
Object.defineProperty(exports, "__esModule", { value: true });
// "Destructuring: is a technique that allows you to unpack values from arrays or objects into separate variables". This process involves breaking down complex data structures into simpler parts, making it easier to work with them.
// destructuring in arrays: 
let fruits = ["apple", "banana", "mango", "grapes"];
let [a, b, m, g] = fruits; //destructuring 
console.log(fruits[0]); //output: apple
console.log(a); //output: apple //now the value of fruits[0] is store in a variable called "a"
// destructuring in objects: 
let person = {
    name: "ali",
    age: 123,
    address: "abc"
};
let { name, age, address } = person; //destructuring //here we can not change name of properties
console.log(person.name); //ali
console.log(name); //ali
