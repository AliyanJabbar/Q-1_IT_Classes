// narrowing in Typescript

let c : string | number 

c = "ali"
console.log(c.toUpperCase())//here, when I hover on c, it will show me that it is a string but I assign a type of string|number to it, this is called narrow. when I put a dot(.) after c, it will show me methods of string

c= 123
console.log(c.toString())//here, when I hover on c, it will show me that it is a number but I assign a type of string|number to it, this is called narrow.when I put a dot(.) after c, it will show me methods of number


function func (a:string | number){
    if ( typeof a == "string"){
      console.log(a)//here I can use methods of strings only because it narrows it to string
    }else{
      a //here, when I hover on "a", it will show that a: number and this is known as narrowing
    }
  }