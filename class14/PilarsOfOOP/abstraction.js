"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//abstraction
// abstract is a criterea or model template for classes. classes are template for objects and abstract are template for classes
class Person {
    name = "ratan lal";
    age = 1;
}
// let p1 = new Person() //we can not make an object from an abstract class(interview question)
class Human extends Person {
    address = "abc";
    name = "chaman lal"; //doing polymorphism
}
let h1 = new Human();
console.log(h1.name); //output: chaman lal
