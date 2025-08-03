"use strict";
// The switch statement executes a block of code depending on different cases.
Object.defineProperty(exports, "__esModule", { value: true });
//it is like the if and else condition
// The switch statement is a part of JavaScript's "Conditional" Statements, which are used to perform different actions based on different conditions. Use switch to select one of many blocks of code to be executed. This is the perfect solution for long, nested if/else statements.
// The break keyword breaks out of the switch block. This will stop the execution of more execution of code and/or case testing inside the block. If break is omitted, the next code block in the switch statement is executed.
// The default keyword specifies some code to run if there is no case match. There can only be one default keyword in a switch. Although this is optional, it is recommended that you use it, as it takes care of unexpected cases.
// syntax:
// switch (expression){
//     case x: {
//         // code block
//     }
//     break
//     case y: {
//         // code block
//     }
//     break
//     default: {
//         // code block
//     }
// }
// This is how it works:
// 1.// The switch expression is evaluated once.
// 2.// The value of the expression is compared with the values of each case.
// 3.// If there is a match, the associated block of code is executed.
// 4.// If there is no match, the default code block is executed.
// practice 1:
switch (new Date().getDay() //it will assign a value to the day from 0-6 means sunday-saturday
) {
    case 0:
        {
            console.log("Sunday");
        }
        break;
    case 1:
        {
            console.log("Monday");
        }
        break;
    case 2:
        {
            console.log("Tuesday");
        }
        break;
    case 3:
        {
            console.log("Wednesday");
        }
        break;
    case 4:
        {
            console.log("Thursday");
        }
        break;
    case 5:
        {
            console.log("Friday");
        }
        break;
    case 6:
        {
            console.log("Saturday");
        }
        break;
    default: {
        console.log("Invalid day number");
    }
}
// Practice 2: sharing of code and default placement
// switch (new Date() .getDay()) {
// default:{ //default can be place at any place
//     console.log("Waiting for the weekend")
// }
// break
// case 4:
//     case 5:{
//         console.log("soon it is weekend")
//     }
//     break
// case 0:
//     case 6:{
//         console.log("It is weekend")
//     }
// }
// 1.// If multiple cases matches a case value, the first case is selected.
// 2.// If no matching cases are found, the program continues to the default label.
// 3.// If no default label is found, the program continues to the statement(s) after the switch.
// learned from w3school
