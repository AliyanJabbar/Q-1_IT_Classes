"use strict";
// enum: is a set of value
// use to 
// returns index or return value
// or define index
// we can also use enum as a type
// syntax:  // enum name {} //enum's syntax is similar to class syntax
// we can write typescript without it but the better practice is to use it 
//enum allows us to store different types of values in a single variable
var fruits;
(function (fruits) {
    fruits[fruits["apple"] = 0] = "apple";
    fruits[fruits["banana"] = 1] = "banana";
    fruits[fruits["grapes"] = 2] = "grapes";
    fruits[fruits["mango"] = 3] = "mango";
    fruits[fruits["waterMelon"] = 4] = "waterMelon";
})(fruits || (fruits = {}));
console.log(fruits);
// For Index:
let fruit = fruits.apple;
console.log(fruit); //Output: 0
fruit = fruits["waterMelon"]; //another method of writing
console.log(fruit); //Output: 4
// For Value:
let Fruit = fruits[0];
console.log(Fruit); //Output: apple
Fruit = fruits[3];
console.log(Fruit); //Output: mango
// Definig Index:
var cars;
(function (cars) {
    cars[cars["ferrari"] = 10] = "ferrari";
    cars[cars["toyota"] = 12] = "toyota";
    cars[cars["mercedez"] = 13] = "mercedez";
    cars["suzuki"] = "SUZUKI";
})(cars || (cars = {}));
let car1 = cars[11];
console.log(car1); //Output: undefiend
let car2 = cars[12];
console.log(car2); //Output: toyota
let car3 = cars[13];
console.log(car3); //Output: mercedez
let car4 = cars[14];
console.log(car4); //Output: undefined
let car5 = cars["suzuki"]; //suzuki ka index print kare ga
console.log(car5); //Output: "SUZUKI"
let corolla = 1 /* car.corolla */;
// let corolla = car[1] //error because we can not access a const enum value using its index because we can change it and const doesn't allow it
console.log(corolla);
