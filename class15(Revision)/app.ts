// TS to JS is called "transpilation", transpilation is a narrower term of compilation
// TRANSPILATION:  the process of converting source code from one high-level programming language to another. 

// DIFFERENCE BETWEEN TRANSPILER AND COMPILER: compiler converts high level language into low level language which understands by a machine on the other hand transpiler only translates one high level language to other like typescript to javascript 

//when we run node fileName is called "interpreter"
// INTERPRETER: An interpreted language is one that does not require compiling into machine language. It is executed by an interpreter who reads the source code and converts it into a form that is directly executed. The interpreter executes code line by line which makes JavaScript synchronous in nature.

// JAVASCRIPT A SCRIPT LANGUAGE?: a programming language that executes tasks within a special run-time environment by an interpreter instead of a compiler. They are usually short and fast 

// compiler means ke sara code saath chale ga or pehle woh high level to low level convert hoga

// humara code chalta kahan hai? terminal per nhi chalta and command prompt per bhi nhi chalta, yeh dono interface hain sirf. code humara "node" per chalta hai


// call stack means storation or set

// call stack me code line by line nhi jata, statement wise jata hai. statement means aik function pura ya phir variable pura 

// ";" (semicolon) is called terminator

// sab ko aik saath mila kar chala den to usko  compression kehte hain means compress karna
// Data compression: is the process of encoding, restructuring or otherwise modifying data in order to reduce its size

// "Global Execution Context" aik servant hai code stack me jo code chalata hai or jab code khatam ho jata hai to relax karta hai
// Global Execution Context
// The reason behind its name 'default execution context' where the code begins its execution when the file first loads in the web browser. GEC performs the two following tasks: Firstly, it creates a global object where it is for Node. js and Window object for the browsers.

/*What does the JavaScript global execution context creates two things for you?
The JavaScript engine first runs the complete source code then does the following:
Create a Global Execution Context(G.E.C) and push it to the call stack.
Creates a global object window in the browser and global in the NodeJs.
Stores the variables with values as undefined and function body references.*/

// Global Execution Context kuch cheezon ko priority deta hai or pehle karta hai

// jin cheezon ko woh prioritize kare ga usko "HOIST" kahen ge, or is process ko hoistation kahen ge 
// Hoisting is JavaScript's default behavior of moving all declarations of functions, variables, classes, or imports to the top of the current scope (to the top of the current script or the current function)

// Global Execution Context sare predefine functions ko hoist karta hai 

// let or const me hoisting nhi hoti 
// var me hoisting hoti hai 


// functions me, return "waiter" ka kaam karta hai 

// e.g:

// let hotel = (param:string)=>{console.log(param)}  
// Output:
// burger
// pizza
// undefined table1 //because console sirf print kare ga or return value ko store bhi kare ga
// undefined table2

// let hotel = (param:string)=> param
// output: 
// burger table1
// pizza table2

// let table1 = hotel("burger")
// let table2 = hotel("pizza")

// console.log(table1, "table1")
// console.log(table2, "table2")

// end 

// .this means self (apne ap se mukhatib)
// arrow function ke paas apna .this nhi hota 

// e.g:

// function foodShop(food:string){
//     return food
// }

// let friesShop = (fries:string)=> fries

// let order1 = foodShop("Burger")
// let order2 = friesShop("fries")

// console.log(order1, "table1")
// console.log(order2, "table2")
// output:
// Burger table1
// fries table2


// asynchronous and synchronous 

// javascript is a synchronous language but it use callBack to make it asynchronous. call back means jahan phanse ga wahan apna kaam dosre ko dede ga