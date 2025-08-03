"use strict";
// promise :  A Promise is an object representing the eventual "completion or failure of an asynchronous operation."
// we use promise to fetch data
// To fetch something is to go and get it. "Go fetch!" you might shout after your dog while throwing a stick into the yard. Fetch comes from the Old English fatian meaning "grasp." When a dog fetches a bone, it grasps it in its mouth.
Object.defineProperty(exports, "__esModule", { value: true });
// promise object properties
// javascript promise object can be :
// 1. pending
// 2. fulfilled (resolve)
// 3. rejected
// the promise object supports two properties: state or result
// while a promise object is "pending" (working), the result is undefined
// when a promise object is "fulfilled", the result is a value
// when a promise object is "rejected", the result is an error object
// syntax: let promiseName = new Promise (()=>{})
// making a Promise:
// let myPromise = new Promise((resolve, reject)=>{ //the name of resolve and reject can be change but perform same function
// console.log("Promise pending")
// setTimeout (()=>{
//     console.log("Promise resolved")
//     resolve (["Ali", "jabbar"]) //calling resolve parameter
//     // console.log("promise rejected")
//     // reject(new Error ("Data fetch failed"))
// },2000)
// })
// // when we make a promise it will give us two function i.e : .then() and .catch()
// // the data we will provide to resolve parameter will recieve in .then()
// // the data we will provide to reject parameter will recieve in .catch()
// //  if our promise will resolve, .then() function will run. and if our promise reject, .catch() function will run
// myPromise //can written in one line
// .then((res)=>{console.log(res)})
// .catch((err)=>{console.log("ap ka data fetch nhi ho saka bhai")})
// using data variable: and making it dynamically
// let myPromise = new Promise ((resolve, reject)=>{
//     console.log("Promise pending")
//     setTimeout (()=>{
//         let Data = ""// if we give value "" to Data, it will rejected
//         if(Data){
//             console.log("Promise resolved")
//             return  resolve(Data)
//         }else{
//             console.log("Promise reject")
//             return reject(new Error ("Data Fetch Failed"))
//         }
//     },2000)
// })
// myPromise
// .then((res)=>console.log(res))
// .catch((err)=>console.log("ap ka data fetch nhi ho saka bhai"))
// OR
// using fetch
// fetch: is a predefine function which returns a promise
// fetch requires api (application programming interface) and API is a bridge which connects the client and server for example: when we see the map of uber and see our vehicle coming, the uber request the map API to give map made by google maps. so it connects uber with google maps. API provide security in that way.
// fetch use for calling api
// no comment url
let url = "https://jsonplaceholder.typicode.com/posts/1"; //this is a link which is getting an object from a server using API //for link search json Placeholder
// 1.
// let fetchData = fetch(url)
// console.log(fetchData) //giving a promise which is in pending position
// 2.
// let fetchData = fetch(url).then((res)=>console.log(res)).catch((err)=>console.log(err))
// console.log(fetchData) //giving response which is something which is not readable
// 3. we have use json() to make it readable
// let fetchData = fetch(url)
// .then((res)=>res.json())
// .then((data)=>console.log(data))
// .catch((err)=>console.log(err))
// console.log(fetchData)
// this is a get request
//  OR
// Using async and await
// async await: returns promise like fetch
// async and await is used on behalf of .then() and .catch()
// making an async function
// let func = async()=> {
// let fetchData = await fetch(url) //using await insted of .then() //await say wait until the promise resolves or rejects //data fetch hoga given url se //jab tak fetch ka result nhi ayega tab tak aage nhi chale ga
// let res = await fetchData.json() //json () makes it readable //this will make fetchData readable and convert it to an object
// console.log(res)
// return res
// }
// func() //giving output without promise pending
// console.log(func()) //give output with promise pending
