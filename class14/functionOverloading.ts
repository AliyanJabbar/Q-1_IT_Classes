//function overloading or signature 
// function overloading use to control types 

function abc (a:number, b:number):void //overload or signature of abc. The condition is that name of the function should be same 
function abc (a:string, b:string):void
function abc (a:boolean, b:boolean):void
function abc (a:boolean, b:number):void
function abc(a:any,b:any):any{}

abc(2,4)
abc("ratan","lal")
abc(true , false)
abc(true , 123) //+3 overloads means ke total 4 overloads hain
