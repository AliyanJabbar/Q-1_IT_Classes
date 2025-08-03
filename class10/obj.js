"use strict";
//Object
Object.defineProperty(exports, "__esModule", { value: true });
//object is a collection of properties and properties are divided into key and value
// let person = {
//     name: "Ratan Lal",
//     age: 25,
//     cellPhone: 9007601,
//     cars: ["Honda","Mehran","Cultus"],
//     mobile:{
//         name: "Nokia",
//         type: "3310"
//     },
//     salary:()=>{
//        return "berozgar"
//     },
//     honest: true
// }
//when we define a function in an object it will become a method
// console.log(person.mobile.type)//Output:3310
// console.log(person.salary) //Output: [Function: salary]
// console.log(person.salary()) //Output: berozgar
// console.log(person.cars.at(1)) //Output: Mehran
// // Or
// console.log(person.cars[1]) //Output: Mehran
// console.log(person.honest) //Output: true
//Practice:
// let park = {
//     name: "Dr. Abdul Kadeer Khan",
//     since: 2001,
//     jhoole: ["slide", "jumping castle", "seesaw", "token rides"],
//     plants: ["grass", "timber", "shrubs","herbs"],
//     dailyVisitors:  function (gardener:string, headGardener: string){
// return `${gardener} is a good person`
//     } 
// }
// console.log(park.dailyVisitors("Shahid", "Kashif"))
//Template literals
// let mySelf ={
// name: "Aliyan",
// age: 16,
// salary: ()=>{
//     return "5000$"
// }
// }
// console.log("name:", mySelf.name) //Output: obj: Aliyan
// console.log(`name: ${mySelf.name}`) //Output: obj: Aliyan
// console.log(`my name is ${mySelf.name}, my age is ${mySelf.age} and my salary is ${mySelf.salary()}`)
//Practice: 
// let person ={
//     name : "Ali",
//     age: 16,
//     class: 10,
//     school: "S.M Public Academy",
//     cars: "no cars",
//     salary: "no salary",
//     brothers: {
//         brother1: "Rohan",
//         brother2: "Rayyan",
//     },
//     sisters: ["Alishba", "Wania"]
// }
// console.log(person.brothers.brother1)
