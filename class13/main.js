"use strict";
// // sir bilal
Object.defineProperty(exports, "__esModule", { value: true });
// // class:
// // def: class is a template of object
// class Human {
//     name: string
//     age: number
// // har class humen aik function (constructor) deta hai
// constructor (n:string,a:number){
//     this.name = n
//     this.age = a
// }
// }
// let student1 = new human("ali",15) //new human() means ke human se aik nai class banao
// let student2 = new human ("zain",17)
// // in above student1 and student2 are instances
// console.log(student1) //output: human { name: 'ali', age: 15 } //here human is class
// console.log(student2) //output: human { name: 'zain', age: 17 }
// // To make it simple, an instance is like a unique copy of a blueprint. Imagine you have a blueprint for a house. The blueprint itself is not a house, but using it, you can build as many houses as you want. Each house you build using the blueprint is an instance of that blueprint.
// 2.
// this:
// Math.random() //here Math is class and random is method
// class person {
//   name: string = "ali";
//   age: number = 45;
//   email: string = "ali@gmail.com";
//   constructor(n:string) {
//     // console.log(this); //output:person { name: 'ali', age: 45, email: 'ali@gmail.com' }
//     // this is an object made by a class person 
//     this.name = n
// }
// rename(rename:string){
//     this.name = rename
// }
// }
// let s1 = new person("zain");
// console.log(s1)
// 3.
// class person {
//     name: string 
// constructor(n:string){
//     this.name = n
// }
// rename (rn:string){
// this.name = rn
// }
//     }
//     let s1 = new person("zain")
//     console.log(s1)
//     s1.rename("ali")
//     console.log(s1)
// 4.
// class Student {
//     name: string 
//     rollNo:number
//     constructor(n:string, r:number){
//         this.name = n
//         this.rollNo = r
//     }
// }
// class Teacher extends Student{
//      ID :number
//     constructor( n:string, r: number, i :number){
//      super(n,r) //super represents the constructor of the parent class. idhr hum parent class ke constructor ko call karwa rhe hain
//         this.ID = i
//     }
// }
// let s1 = new Student("ali", 16)
// let t1 = new Teacher("Sir Bilal", 7, 123)
// console.log(s1)
// console.log(t1)
// 5.
// extend inherit karta hai or implement paband karta hai 
// class Student {
//     name = "ali"
//     age = 16
// }
// class Teacher implements Student { //implement mean ke name and age lazmi deni hogi apko baki kuch bhi de do 
//     name = "zain"
//     age = 17
//     id = 123
// }
// let t1 = new Teacher()
// console.log(t1)
