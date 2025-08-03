"use strict";
// Rest and Spread Operator
Object.defineProperty(exports, "__esModule", { value: true });
// syntax: ... (three dots)
// Spread
// spread operator spread or expands data
// main point: spread is use to unpack elements from an array or properties from an object and place them into another array or object based on where they are used
// 1. // spread operator in arrays:
// let arr1 = ["ali", "ahsan", "sajid"]
// let arr2 = ["rubas", "shaheer", "arham"]
// let updateArray = [...arr1,...arr2]//using spread operator //joining two arrays and making it dunamic means ke jo changing arr1 and arr2 me karen ge woh is me bhi ho jae gi
// console.log(updateArray) //Output: [ 'ali', 'ahsan', 'sajid', 'rubas', 'shaheer', 'arham' ]
// 2. //  spread operator in objects:
// let studentObj = {
//     name: "ali",
//     age: 18,
//     class: 11,
//     hobbies: ["Cricket","Coding", "Reading"]
// }
// let newStudent = {
//     name: "zain", //changing in existing property
//     salary : "berozgar" //adding new property
// }
// let updatedObj = {
//     ...studentObj,
//     ...newStudent,
// }
// console.table(studentObj)
// console.log(newStudent)
// console.log(updatedObj)
/*output: {
  name: 'zain',
  age: 18,
  class: 11,
  hobbies: [ 'Cricket', 'Coding', 'Reading' ],
  salary: 'berozgar'
}
*/
// Rest
// rest operator combine data
// main point: the rest operator is only used in function parameters or for destructuring, It allows a function to accept infinite number of arguments and collects them as an array
// 1. //rest operator collecting all the arguments in an array
// function f1 (...numbers:number[]){
//     console.log(numbers) //Output: [ 1, 2, 3, 4, 5 ]
// }
// f1(1,2,3,4,5)
// 2.
// the rest operator can also be used to collect the rest of the elements in an array
// let [first, second, ...remaining] = [1, 2, 3, 4, 5];
// console.log(remaining) //output : [ 3, 4, 5 ]
// 3.
// or it can also be used to collect the rest of the properties in an object
// let obj =  {
//     name:"ali",
//     age: 16,
//     address: "abc"
// }
// let {
//     name, 
//     ...remaining
// } = obj
// console.log(remaining) //Output: { age: 16, address: 'abc' }
// 4.
// the rest operator is used to gather elements into an array
// function sum(a:number, b:number, ...otherNumbers:number[]){ //using rest operator
// console.log(`sum of first two numbers: ${a+b}`) //Output:14
// console.log(`Other numbers except first two numbers: ${otherNumbers}`) //Output: [ 3, 1, 7, 9, 4, 5 ]
// console.log(`sum of starting three numbers: ${a+b+ otherNumbers[0]}`) //giving index to array because now all the arguments are stored in an array,except the first two numbers 
// }
// sum (12,2,3,1,7,9,4,5)
