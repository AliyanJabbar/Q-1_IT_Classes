// Type assertion or explicit casting:

// repo:
let myname: unknown = "Zia";
console.log((myname as string).length);
console.log((<string> myname).length)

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

let message :unknown = "hello Typescript"
let stringMsg :string =<string> message
console.log(stringMsg.toUpperCase()) //same output as the above 


