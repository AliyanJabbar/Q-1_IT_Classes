// enum: is a set of value
// use to 
// returns index or return value
// or define index

// we can also use enum as a type
// syntax:  // enum name {} //enum's syntax is similar to class syntax

// we can write typescript without it but the better practice is to use it 

//enum allows us to store different types of values in a single variable

enum fruits {
 apple,
 banana,
 grapes,
 mango, 
 waterMelon
}
console.log(fruits)
// For Index:
let fruit = fruits.apple
console.log(fruit) //Output: 0

fruit = fruits["waterMelon"] //another method of writing
console.log(fruit) //Output: 4

// For Value:

let Fruit = fruits[0]
console.log(Fruit) //Output: apple

Fruit = fruits[3]
console.log(Fruit) //Output: mango

// Definig Index:

enum cars {
  ferrari = 10,
  toyota = 12,
  mercedez,
  suzuki = "SUZUKI", //defining index
}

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


// const enums
const enum car {
  mehran,
  corolla
}

let corolla = car.corolla 
// let corolla = car[1] //error because we can not access a const enum value using its index because we can change it and const doesn't allow it
console.log(corolla)