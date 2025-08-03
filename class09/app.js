"use strict";
// array methods
Object.defineProperty(exports, "__esModule", { value: true });
// let students = ["Ali", "Zain", "Bilal", "Huzaifa"] //array is a collection of data //array is always starts from 0 which is known as index but the length of this array is 4
// console.log(`students: ${students}`) //original array
// to access array methods we will use dot notation
//1.
//  students.pop() //The pop() method removes the last element from an array.
// console.log(`pop: ${students}`)
// 2.
//  students.push("Hamza") // The push() method adds new items to the end of an array.
// console.log(`push: ${students}`)
// 3.
// students.shift() //removes the first element from an array
// console.log(`shift: ${students}`)
// 4.
// students.unshift("Taha", "Farhan") // to add one or more elements to the beginning of an array
// console.log(`unshift: ${students}`)
// 5.
// console.log(students.pop()) //it will return or show us the value which we have pop
// 6.
// console.log(students.push("maha")) //it will return or show the total length, not index,after adding maha //here we are giving value so it wil show us the length of the array. here length means total elements and index starts from 0, both length and index are not same
// 7.
// console.log(students.shift()) //it will return the first element or value
// 8.
// console.log(students.unshift("Ahsan")) // it will return the length of the array after adding Ahsan at index 0 means starting.
// 9. slice means pieces
// console.log(students.slice(-2,4)) //slice will make a new array, not make changes in the original array // in slice we will give starting index and ending index, the slice will make a new array but it doesn't include the ending index. here the last -2 means second last
// 10.
//Practice
// let cars = ["Toyota", "Audi", "Ferrari", "lamborghini"]
// cars.pop()
// console.log(cars) //Output : [ 'Toyota', 'Audi', 'Ferrari' ]
// cars.push("honda")
// console.log(cars) //Output: [ 'Toyota', 'Audi', 'Ferrari', 'lamborghini', 'honda' ]
// cars.shift()
// console.log(cars) //Ouput: [ 'Audi', 'Ferrari', 'lamborghini' ]
// cars.unshift("Hyondi")
// console.log(cars) //Output: [ 'Hyondi', 'Toyota', 'Audi', 'Ferrari', 'lamborghini' ]
// console.log(cars.slice(1)) //Output: [ 'Audi', 'Ferrari', 'lamborghini' ]  //if we will not give an ending value to slice, it will continue its value till the end of the array
// 11.
// console.log(students.slice(7)) //there is no value in the given array, having index 7 so it will give us an empty array like this []
// 12.splice
// students.splice(1, 2) //in splice, first argument is the index from which we will start and the second argument will be the total count. splice method delete the values from the original array, according to the given arguments, and then makes a new array of the deleted items
// 13.
// console.log(students.splice(1,1, "adil", "sara")) // we can add something on the position of something using splice.
// console.log("original array:" ,students)
// see all things from w3school
//Home Practice :
// let vehicle = ["car", "bike", "bus", "train"];
// vehicle.pop() //last element remove
// console.log(vehicle) //Output: [ 'car', 'bike', 'bus' ]
// vehicle.push("airplane") // add the given value at the end
// console.log(vehicle) //Output:  [ 'car', 'bike', 'bus', 'train', 'airplane' ]
// vehicle.shift() //remove first element
// console.log(vehicle) //Output: [ 'bike', 'bus', 'train' ]
// vehicle.unshift("airplane") // add the given value at the beginning
// console.log(vehicle); //Output: [ 'airplane', 'car', 'bike', 'bus', 'train' ]
// console.log(vehicle.slice(-3, 3)) //makes a new array and not make change in the original array
// console.log(vehicle)
// console.log(vehicle.splice(-2, 1)) //Output:[ 'bus' ] //-2 means second last  //first argument is of starting value and the second argument is of total value count to delete // splice method will also make changes to the original array
// console.log(vehicle) //Output:[ 'car', 'bike', 'train' ]
// console.log(vehicle.splice(1,0)) //Output: []
// console.log(vehicle.splice(0,1,"airplane"))  //Output:  [ 'bike' ] //we can replace any selected element with the help of splice
// console.log(vehicle) //Output: [ 'car', 'airplane', 'bus', 'train' ]
// slice() and splice() method will make a new array. but only slice method will not make any changes to the original array
