"use strict";
//short circuiting: //agar left wali condition true hogi to right wala chal jae ga
// (advance OR easy teranary operator) also known as short circuit
Object.defineProperty(exports, "__esModule", { value: true });
let user = "ratan lal";
// if condition is true all code will run written after "&&"
user == "ratan lal" && console.log("Hello", user);
let users = ["ali", "zain"];
users && console.log(users); //agar users ke andar data hoga to chale ga
!users && console.log(users); //agar users ke andar data nhi hoga to chale ga
