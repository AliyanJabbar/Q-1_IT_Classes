"use strict";
// syncrous means line by line chale ga 
// asynchronous line by line nhi chale ga
Object.defineProperty(exports, "__esModule", { value: true });
// synchronous: 
// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// call stack is our vsCode 
//callStack first runs synchronous code and then asynchronous code 
// it will give asynchronous code to WebAPIs to process the code and then after the process it will transfer to callBack Queue 
// event loop check the call Stack, if it is empty it will run the code of call back queue but if the call stack is not empty it will first empty the call stack and then runs the code of call back queue
// asynchronous: 
// console.log(1)
// console.log(2)
// console.log(3)
// setTimeout(()=>{
//     console.log(4)
// },0) //timer of 2 seconds
// console.log(5)
//another example of asynchronous: 
// let a = 1
// let b = 2
// setTimeout(()=>{
// console.log(a)
// },1000)
// a = 10
// console.log(b)
// Output: 
// 2
// 10
// setTimeout syntax: 
// setTimeout (()=>{},2000)//here 2000 is miliseconds
// set timeout works asynchronously
// setTimeout(()=>{
//     console.log("heloo set time out")
// },3000) //3000 miliseconds
