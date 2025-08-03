"use strict";
//encapsulation
// public, private, protected
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    _name = "ratan lal"; //if we don't write something at the beginning of property it means that it is public //writing "_" before property name is conventional(rivaj = likhne ka better tarika) not necessary. It indicates that property is private
    getName() {
        return this._name;
    }
    changeName() {
        return this._name = "Chaman lal";
    }
}
const p1 = new Person(); //using class as a type
// console.log(p1.name) //use when public
// console.log(p1.getName()) //use when private //output: ratan lal
// console.log(p1.changeName()) //output: Chaman lal
console.log(p1 instanceof Person); //output: true //asking that p1 is made from person class or not means it will give answer in boolean
//  for protected
class Insan {
    name = "chaman lal"; //protected means it is private but you can also use it in another class which extends Insan
    age = 20;
}
class Human extends Insan {
    getName() {
        return this.name;
    }
    changeName() {
        return this.name = "ratan lal";
    }
}
let h1 = new Human();
console.log(h1.getName()); //output: chaman lal
console.log(h1.changeName()); //output: ratan lal
