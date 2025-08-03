//1.// //Arrow Function
// let newName = () => { //anonymous function because we are not assigning name to function, we are assigning name to our variable
//     console.log("hello")
// }
// newName ()

// //Normal function
// function oldName (){
//     console.log("hello")
// }
// oldName()

//2.we use arrow function because it is shorter way of writing our code
// example of arrow function,
// let multiplication = (num1:number, num2:number)=>  num1 * num2
// console.log(multiplication(2, 3))

//3. Variable Scope

// let myName = "ali"; //This is global variable, we can access it anywhere in our code
// {let number = 25;} //This variable is not global because we have given it a block
// function yourName() {
//   let area = 98;
//   console.log(myName);

//   console.log(area); //This is in the block
// }
// yourName();
// console.log(area); //This is not in the block


//4.Sub Nested function means function ke andar function ke andar function and we are also finding block of some variables 
// function firstFunc () {

//     let name1 = "ali"
//     function secondFunc (){
// console.log(name1)
// let name2 = "hamza"
// function thirdFunc (){
//     console.log(name2)
// }
// thirdFunc()
//     }
//     secondFunc()
// }
// firstFunc()

//5.
// var function scope or global scope
// let block scope 
// const block scope 

//6. Union Type, this is unique in typescript
// let name1:string | number | boolean | undefined = "atma ram" //string 
// name1 = 11 //number
// name1 = true //boolean
// name1 = undefined // undefined, this can be an empty space or gap, we mostly use undefined with all our types, so our website won't crash

