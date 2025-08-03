//Function

// 1.
// function MyFunc(){ //here {} is called as body
//     console.log("Hello Function") // if we want to run body, we have to call it
// }
// MyFunc()//here I call the function
// MyFunc()//we can call function multiple times to use it

// 2.
// function myfunc(){  //void fnction is a function that doesn't returns
//     let total= 2*3
//     console.log(total)
// }

// myfunc()

// 3.
// function myfunc(){
//         let total= 2*2
//     return total
// }
// let TotalNum = myfunc()
// console.log("TotalNum:" ,TotalNum)

// 4.
// function add(){
//     2+2
// }
// let total= add()
// console.log(total) //it will result in undefined because we didn't return it

// 5.
// function add(){
//    return 2+2
// }
// let total= add()
// console.log(total) //it will result in 4 because we have return it

// 6. //if else
// let user = "Chaman Lal";
// let OTP = 123;

// if (user != "Ratan Lal") {
//   console.log("sending OTP...");
// } else {
//   console.log("invalid user");
// }
// if (OTP == 123) {
//   console.log("welcome", user);
// } else {
//   console.log("invalid OTP");
// }

// 7. //Nested if else means if else ke andar if else
// let user = "Ratan Lal";
// let OTP = 123;

// if (user == "Ratan Lal") {
//   console.log("sending OTP...");
//   if (OTP == 123){
//     console.log("welcome", user)
//   }else {
//     console.log("invalid OTP")
//   }
// } else {
//   console.log("invalid user");
// }

// 8.
// function login() {
//   let user = "Ratan Lal";
//   let OTP = 123;

//   if (user == "Ratan Lal") {
//     console.log("sending OTP...");
//     if (OTP == 123) {
//       console.log("welcome", user);
//     } else {
//       console.log("invalid OTP");
//     }
//   } else {
//     console.log("invalid user");
//   }
// }
// login(); //here we are calling function whose name is login

// 9.
//explanation:
//a.we use function when we want to use our big code multiple times
//b.we have to call function every time we want to use it

// 10.
//syntax of function:
// function functionName (){
//    //here we write our code
// }
// functionName ()//here we are calling our function

// 11.
// function add() {
// let nums = 5 + 8
// return nums //here we can not use console.log(nums) because we have store it in a variable called sum and we will use it in multiple places, so for using it in multiple places we use return
// }
// let sum =add();
// console.log(sum)

// 12. dry means don't repeat yourself
// function greet(name: string) {
//   console.log(`AssalamoAliqum ${name}`);
// }
// greet("Ratan Lal");
// greet("Chaman Lal");



// 13.
// function add(num1: number, num2: number)//here we are giving parameters
// {
//  let sum = num1 + num2
//  return sum
// }
// console.log(add(4,66)) //here we are giving arguments, calling the function and printng it



//area of circle
//even odd
//average
// find max and min 
// validate password means password is not strong