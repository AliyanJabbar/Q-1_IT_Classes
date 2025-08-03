// function overloading 

// we use it to maintain data type 

// making signature: 
function sum(a:number, b:number):number
function sum (a:string, b: string): string


function sum (a: any, b: any):any{
    return a+b
}
console.log(sum(12,2)) //hover on sum 
console.log(sum("Hello","function overloading"))//hover on sum 
