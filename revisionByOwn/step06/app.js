// Type assertion or explicit casting:
// repo:
var myname = "Zia";
// console.log((myname as string).length);
// console.log((<string> myname).length)
// my work:
// In typescript, Type assertion is a technique that informs the compiler about the type of a variable.
// Type assertion allows you to set the type of a value and tell the compiler not to infer it. 
// We can either use <> angular brackets or as keyword to do type assertion 
// e.g:
// using "as" as a keyword:
// let message :unknown = "hello Typescript"
// let stringMsg :string = message as string 
// console.log(stringMsg.toUpperCase()) // HELLO TYPESCRIPT
// using "<>"angular brackets: 
var message = "hello Typescript";
var stringMsg = message;
// console.log(stringMsg.toUpperCase()) //same output as the above 
var myName = "ali";
myName;
console.log(myName);
