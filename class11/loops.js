"use strict";
// initialization means "=" use kar ke kuch den ge. initialized means value is assigned
// declaration means sirf starting karen ge //. If the value is not assigned to the Variable, then the process is only called a Declaration.
Object.defineProperty(exports, "__esModule", { value: true });
// for loop //we use for loop when we know exact length 
// for (let i = 1; i <= 10 ; i++){ //1. initialization 2. condition 3.increment/decrement
//     console.log(i) // 1 to 10
// }
// while loop //isko jab use karen ge jab humen user se input lena hota(inquirer) hai or humen length nhi pata hoti 
// let i = 1 //1. initialization
// while (i <=10){  //2. condition
//     console.log(i) //1 to 10
//     i++ //3.increment/decrement
// }
// do while loop //yeh jo he na yeh aik baar to code lazmi chalaye ga uske baad condition dekhe ga
// do means karo 
// while me condition den ge 
// let i = 1 //initialization
// do { //jo kam karna hai 
//     console.log(i)//1 to 10
//     i++ //increment/ decrement
// } while (i <= 10) //condition
// for in loop OR for each loop
// let i: any//Only Declaration not initialization //in for in loop, the data type should be any
// let nums = [12, 14, 16, 18]
// for (i in nums){
//     console.log(nums[i])
// }
// OR 
let nums = [11, 13, 15, 17];
nums.forEach(num => {
    console.log(num);
});
// for of loops 
// let nums = [12, 14, 16, 18]
// for (let num of nums){
//     console.log(num)
// }
