"use strict";
// getter and setter
Object.defineProperty(exports, "__esModule", { value: true });
// getter means to get something
// setter means to set something
class person {
    _name = "ratan lal";
    get name() {
        //get is a predefine function. we are only writing get before a function or method
        return this._name; //getter always return something
    }
    set name(val) {
        //it is convention to give name of function of setter as same as getter
        this._name = val; //setter always takes one parameter
    }
}
let p1 = new person();
console.log(p1.name); //here we are calling getter function whose name is "name" //output: ratan lal //here name is a function but we can not call it because we have use get, which is already a predefine function
p1.name = "Chaman Lal"; //setting a value for name using setter method made in the class person 
console.log(p1.name); //output: chaman lal //here we are calling getter but now the value is set to "chaman lal"
