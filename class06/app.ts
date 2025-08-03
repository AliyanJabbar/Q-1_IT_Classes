//1. // function calculator (n1:number, n2:number, sign:string){ //parameters variable hai jis me koi bhi value a sakti hai
    
//     if (sign == "+") {
//         console.log(n1 + n2)
//     }else if (sign == "-") {
//         console.log(n1-n2)
//     }else if (sign == "*") {
//         console.log(n1 * n2)
//     }else if (sign == "/") {
//         console.log(n1 / n2)
//     }else {
//         console.log("invalid sign")
//     }
// }
// calculator(10,5,"*") //Output = 50
// calculator(10,5,"/") //Output = 2
// calculator(10,5,"+") //Output = 15
// calculator(10,5,"-") //Output = 5

//dynamic function means that it take value as parameter



//2.// Arrow Functions or lambda Funtion or Anonymous Function because it does not have reserved keyword. Arrow function have no name
//syntax = 
// let func = () => {} 
// func() //here we have called our function



//3.// making a normal and an arrow function to find difference

// function myFunction (){ //this is a normal function
//     console.log("Hello normal function.")
// }


// let myFunc = () => { //this is an arrow function, arrow function has change in syntax
//     console.log("Hello arrow function.")
// }

// myFunc()
// myFunction()

// 4. // a calculator using arrow function
// let myCalc = (n1:number, n2:number, sign:string) => { //for making it strongly typed, we have to hover on myCalc and it will suggest me the type of this arrow function
//     if (sign == "+") {
//         console.log(n1 + n2)
//     }else if (sign == "-") {
//         console.log(n1 - n2)
//     }else if (sign == "*") {
//         console.log(n1 * n2)
//     }else if (sign == "/") {
//         console.log(n1 / n2)
//     }
// }
// myCalc(20, 10, "+") //Output = 30
// myCalc(20, 10, "*") //Output = 200
// myCalc(20, 10, "-") //Output = 10
// myCalc(20, 10, "/") //Output = 2


//5. 
// function nameFunc (){} //name func
// () => {} //arrow function

//6.explanation from google
//Lambda expressions, often referred to as arrow functions, are a fundamental feature in modern JavaScript. They serve as concise and anonymous functions, capable of creating function expressions without the need for the traditional "function" keyword.

//The term “Lambda” comes from mathematics, where it's called lambda calculus. In programming, a Lambda expression (or function) is just an anonymous function, i.e., a function with no name.

//7. Arrow function is one line function or simple function
// function myFunc (n1:number){ 
//     return n1+2
// }
// normal function took 3 lines

// let arrowFunc = (n1:number) => n1+2 //here we are retutning a value in arrow function
// let arrowFunc2 = (n1:number) => (n1+2) //here we are again retutning a value in arrow function
//arrow function took only one line 

//8.

// let marksheet = (marks:number) => {
//     if (marks >= 95 && marks <= 100){
//         console.log("your grade is A++")
//     }else if (marks >= 90 && marks <= 94) {
//         console.log("your grade is A+")
//     }else if (marks >= 85 && marks <= 89) {
//         console.log("your grade is A")
//     }else if (marks >= 80 && marks <= 84) {
//         console.log("your grade is B++")
//     }else if (marks >= 75 && marks <= 79) {
//         console.log("your grade is B+")
//     }else if (marks >= 70 && marks <= 74) {
//         console.log("your grade is B")
//     }else if (marks >= 60 && marks <= 69) {
//         console.log("your grade is C")
//     }else if (marks >= 50 && marks <= 59) {
//         console.log("your grade is D")
//     } else if (marks >= 40 && marks <= 49) {
//         console.log("your grade is E")
//     }else if(marks < 40){
//         console.log("your grade is Fail")
//     }else if (marks > 100 || marks < 0){
//         console.log("enter valid marks.")
//     }
// }
// marksheet(86.5) //Output = your grade is A