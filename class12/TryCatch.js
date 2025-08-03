"use strict";
// try catch:
// syntax: try{}catch(){}
Object.defineProperty(exports, "__esModule", { value: true });
// try and  catch works synchronously
// if we want to make them work asynchronously than we have to use them in an async function
// we use try catch for error handling
// we will put all our code in try block {}, if it has error than the catch block will run but if it doesn't has error, it will ignore catch block
// try catch also known as error handling
// console.log("start");
// 1.
// try {
// //   let a = "aliyan";
//   console.log(a);
// } catch (error) {
//     console.log("something went wrong");
// }
// 2.
// try{
//     let func = ()=>{
//         for (lett i = 1; i <=5; i++){
//             console.log(i)
//         }
//     }
//     func()
// }catch(error){
//     console.log("something went wrong")
// }
// 3. if we want to use try catch asynchronously than we have to use try and catch inside an async function
// async function f1(){
//         try {
//         let fetchData = await fetch("https://jsonplaceholder.typicode.com/todos/1")
//         let res = await fetchData.json()
//         console.log(res)
//         }
//     catch (error) {
//         console.log("error")
//     }
// }
//     f1() //should call function out of try block
//     console.log("end");
