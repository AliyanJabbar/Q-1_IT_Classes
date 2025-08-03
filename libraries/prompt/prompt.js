"use strict";
// prompt works in type common js 
Object.defineProperty(exports, "__esModule", { value: true });
let prompt = require('prompt-sync')();
//
// get input from the user.
//
// prompt always takes data as string 
let n1 = prompt('What is your first number?'); //here n1 is a string 
// first method to convert it into integer 
let number1 = parseInt(n1);
// second method
let n2 = parseInt(prompt("What is your second number?"));
let result = number1 + n2;
console.log(result);
// export{}
