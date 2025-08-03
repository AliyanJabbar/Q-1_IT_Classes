
// “Type compatibility“: refers to the similarity of two types to each other

// Duck Typing: 
// According to TypeScript, Duck-Typing is a method/rule used to check the type compatibility for more complex variable types. TypeScript uses the duck-typing method to compare one object with other objects by checking that both objects have the same type matching names or not

  
//   structural Typing: 
// means if two interfaces or classes have same structure means properties than they can be equal:
// example:

// interface Pet {
//     name:string
   
// }

// class Dog {
//     name:string = ""
//     age:number  =123
// }

// let pet:Pet = new Dog()

// console.log(pet) //Dog { name: '', age: 123 }

