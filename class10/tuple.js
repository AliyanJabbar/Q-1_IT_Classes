"use strict";
//tuple 
Object.defineProperty(exports, "__esModule", { value: true });
// tuple is a type array.
// In tuple we can define type of every index
//the length of tuple array is predefined
// TypeScript tuples are like arrays with a fixed number of elements. They provide us with a fixed-size container that can store values of multiple types, where order and structure are very important. This data type is best used when we know exactly how many types we want to allow in an array
// 1. Typed arrays or tuple
// let arr:[string, number,boolean,string] = ["Ratan Lal", 15 , true , "Chaman Lal"]
// let arr2 : [string, number , string, boolean?] = ["Ratan Lal", 15, "Chaman Lal"] //here boolean is optional //we can give optional value using "?"
// console.log(arr2) //Output: [ 'Ratan Lal', 15, 'Chaman Lal' ]
// 2. Readonly Tuple
// A good practice is to make your tuple readonly.
// Tuples only have strongly defined types for the initial values:
// let array: readonly [string, number, boolean] = [ "ali", 15 ,true]
// array.push("zain") //error : Property 'push' does not exist on type 'readonly [string, number, boolean]'
// console.log(array)
// 3. Named Tuples:
// Named tuples allow us to provide context for our values at each index.
// let namedTuple: [x : number , y : number] =  [15, 20] // named tuple means ke hum har index ki value ke saath us ka name bhi de sakte hain
// console.log(namedTuple)
// 4. Destructuring Tuples:
// Since tuples are arrays we can also destructure them.
// let fruits: [string, string] = ["Banana", "Apple"]
//  let [x, y] = fruits
//  console.log(y) //Output: Apple
