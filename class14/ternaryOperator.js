"use strict";
// we use ternary operator in next.js alot
Object.defineProperty(exports, "__esModule", { value: true });
// ternary operator: An alternative to the if/else statement, the ternary operator allows JavaScript developers to write concise(short) conditional statements. It is written as “?:” and takes three operands; a logical condition, a value to return if true, and a value to return if false
// using if/else statement:
let user = "ratan lal";
let passw = 123;
if (user == "ratan lal") {
    console.log("Hello ratan lal");
}
else {
    console.log("Invalid user");
}
// we can make our work easier and simpler with the help of ternary operator
//it is another method of writing the above code
// using ternary operator: 
user == "ratan lal" && passw == 123
    ? console.log("Hello ratan lal") //return if logic or condition is true
    : console.log("Invalid user"); //return if logic or condition is false
