"use strict";
// ES6 introduced javascript classes
Object.defineProperty(exports, "__esModule", { value: true });
// Javascript classes are templates for javascript objects
// class:
// syntax: class className {}
// (oop)object oriented programming use for organizing or structuring or managing our work. It is a computer programming philosophy or concept which helps to organize our data 
// class is a portion where we manage our data 
// use: by making classes we can make different portions for different things. And in that way we can manage our data
// "The object-oriented programming" is basically a computer programming design philosophy or methodology that organizes/ models software design around data, or objects rather than functions and logic. An object is referred to as a data field that has unique attributes and behavior.
// classes are blue print of objects. class is a factory which produces objects
// class is a sketch of an object 
//object is a real shape of a class 
// 1.
// class Person { //class have states and behaviours
//     //states are properties 
//     //behaviours are methods
// name!: string 
// age : number | undefined
// }
// // class ke andar functions ko methods kehte hain 
// const person = new Person() //here person is now an object 
// person.name = "Ali"
// person.age = 16
// console.log(person)
// 2.
//Base / Parent class
// class mobilePhone {
//     name : string 
//     cost : number | undefined
//     color!: string 
//     // in class we can directly make a function without using the reserved keyword of function 
//     constructor (n:string, Cost: number, Color: string){ //it is a method or function 
//       this.name = n 
//       this.cost = Cost 
//       this.color = Color
//     }
//     display(){ //making a function which is called a method here  
//         console.log(`${this.name}'s price was ${this.cost} and had a color of ${this.color}`)
//     }
// }
// // let MobliePhone = new mobilePhone("Infinix Hot 12", 50000, "White") //here we are calling constructor  and making an object
// // MobliePhone.display()
// // // console.log(MobliePhone)
// // let laptop = new mobilePhone("Lenovo Thinkpad", 55000,"Black")
// // laptop.display()
// // first principle of oop(object oriented programming) i.e. INHERITANCE
// // inheritance: 
// //child class or derived class
// class electronics extends mobilePhone { //extending an existing class
//     warrantyInYears!: number 
//     constructor (name: string, cost : number, warranty: number,color:string){
// super(name, cost,color)
// this.warrantyInYears = warranty
//     }
// showWarranty(){
//     super.display()
//  console.log(`The warranty of ${this.name} is ${this.warrantyInYears} years`) //we use super when calling something from the parent class   
// }
// }
//    const led = new electronics("LED", 2500, 2 , "black") //new for making a new object 
// led.showWarranty()
// oop me object ko instance kehte hain  
