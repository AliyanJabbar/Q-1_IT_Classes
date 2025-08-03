// Structural Typing

interface A {
  name: string
}

interface B extends A { //extending interface A and making a new interface which also contains properties of A
  age: number
}


let a : A= {
  name: "ali",
};

let b : B = {
  name: "zain",
  age: 23,
};

// stale obj
// stale comes from steal (churana)
// a = b; //type is not same but the minimum requirement is fulfill. Suppose this is (equation 1)
// b = a; //here type is not same and the minimum requirerment is also not fulfill because it requires name and age

// fresh obj
// if we put value of b in (equation 1)

// this is fresh obj 
// a = {  //it will give error because we are making fresh object here and it will not allow us to do this
//   name: "zain",
//   age: 23,
// };