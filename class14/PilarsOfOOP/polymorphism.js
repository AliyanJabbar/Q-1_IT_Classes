"use strict";
// polymorphism or overwrite
Object.defineProperty(exports, "__esModule", { value: true });
class person {
    name = "ratan lal";
    age = 20;
}
class human extends person {
    name = "chaman lal"; //overwriting the property name means polymorphism
}
let h1 = new human();
let p1 = new person();
console.log(h1.name); //output: chaman lal
console.log(p1.name); // output: ratan lal
