"use strict";
//function overloading or signature 
// function overloading use to control types 
Object.defineProperty(exports, "__esModule", { value: true });
function abc(a, b) { }
abc(2, 4);
abc("ratan", "lal");
abc(true, false);
abc(true, 123); //+3 overloads means ke total 4 overloads hain
