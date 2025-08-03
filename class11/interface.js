"use strict";
// Own Practice before class till line no. 38
Object.defineProperty(exports, "__esModule", { value: true });
// Interface: means ke hum object ki data types ko store karwa ke koi name den ge phir us object ko woh name as a data type de den ge. interface is only applicable to objects
// we use type alliases and intrerface to increase control on our code because if we change type from interfaces or alliases, it will automatically change type on every variable or object or array in which we have assign the type or interface
// let obj: objType = {
//   name: "ali",
//   age: 16,
//   myFunc: () => {
//     console.log("Hello interface");
//   },
//   hobbies: ["cricket", "coding", "programming"],
//   function: function () {
//     console.log("hello function");
//   },
//   NestedObj: {
//     name2: "ali",
//     age2: 17,
//   },
// };
// // "interface" is a reserved keyword
// interface objType {
//   name: string;
//   age: number;
//   myFunc: () => void;
//   hobbies: string[];
//   function: () => void;
//   NestedObj: {
//     name2: string;
//     age2: number;
//   };
// }
// person.function()//Output: hello function
// person.myFunc() //Output: Hello interface
// console.log(obj);
// we can extend an interface as shown below:
// interface objInterface {
//     name: string,
//     age: number
// }
// interface extentedObjInterface extends objInterface {
//     salary : string | number
// }
// let person: extentedObjInterface ={
//     name: "ali",
//     age: 18,
//     salary: "Berozgar"
// }
// console.log(person)
