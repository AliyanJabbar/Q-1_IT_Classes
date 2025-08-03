// // 1. Arthmetic Operators
// // +, -, *, /, %
// console.log(2+5)  //addition
// console.log(2*5) //multiplication
// let n1=2 //strongly typed
// let n2 = 4 //strongly typed
// let n3= n1+n2 + 2 //not strongly typed
// console.log(n2/n1)
// console.log(n3/n1)
// let answer= n1 + n3
// console.log(answer)
// console.log(answer-n1)
// let num1 = 10
// let num2 = 5
// console.log(num2 % num1)
// console.log(num1 % num2)
// console.log(num1 / num2)
// 2. Assignment Operator is "=" which is use for assigning
// =, +=, -=, /=, *=, ++, --
var x = 10;
// x++ // x++ = x + 1
// console.log(x)
// x-- //x-- = x - 1
// console.log(x)
// x += 5 // This condition is equal to "x =x + 5"
// console.log(x)
// x -= 4 // x= x-4
// console.log(x)
x /= 5; // x= x/5
console.log(x);
// x *=2 // x = x * 2
// console.log(x)
// console.log(x += 5)
//3. Comparision Operators // give result in boolean form
// >, <, >=, <=, ==, ===
// let y = 5;
// console.log(y > 3)  //true
// console.log(y < 4)  //false
// console.log(y >= 6)  //false //it means greater than or equal to
// console.log(y >= 5) //true
// console.log(y <= 6)  //true
// console.log(y <= 5) //true
// console.log(y == 3) // "==" for checking value only and not data type   //false
// console.log(y == "3")  //false
// console.log(y == "5") // it will compare value only and not data type  //true
// console.log(y === "5"); // it will compare value and data type because of "==="   //false
// console.log(y === 5); // it will compare value and data type because of "==="  //true
//4. logical operators use "and = &&" and "or = ||" and "!, which means not"
// let z = 5
// console.log(z == 5 && z > 6) // && means both conditons should be true then it prints true //false
// console.log(z > 3 || z == 6) // || means if any one condition is true than it will print true  //true
// console.log(z != 5) //! means not  //false
// console.log(z != 6) //true
// console.log(z != z+1) //true //here we can not use z++ instead of z+1, if we use it, it will show wrong answer
// let w = 6
// console.log(z != 6 && z != w ) //true
// console.log( z != w-1 ) //false
// export let func = (num1:number , num2:number  ) => num1 * num2 
