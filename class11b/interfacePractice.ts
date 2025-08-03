
interface studentType {
    name: string;
    age: number;
    email: string;
    school: string;
    salary?: number | string;
  }

  // let student1: studentType = {
  //   name: "ali",
  //   age: 23,
  //   email: "ali@gmail.com",
  //   school: "S.M Public school",
  // };

// extending interface

interface teacherType extends studentType {
  car: string;
}

interface teacherType2 extends teacherType {
  houses: number;
}

let teacher: teacherType = {
  name: "zain",
  age: 43,
  email: "zain@gmail.com",
  school: "S.M Public school",
  salary: 20000,
  car: "Ferrari",
};

let teacher2: teacherType2 = {
  name: "zain",
  age: 43,
  email: "zain@gmail.com",
  school: "S.M Public school",
  salary: 20000,
  car: "Ferrari",
  houses: 2,
};


// if I make two interfaces of same name they will merge 

// merging interfaces

interface std {
  name: string
}

interface std {
  age: number
}

let student: std = {
  name: "ali",
  age: 23
}





// practice 

let rohan: rohanType = {
  name: "chada",
  age: 12,
  class: 7,
  pass: false , 
  salary: "berozgar"
}

interface rohanType {
  name: string
  age: number
  class: number
  pass: boolean 
  salary: number | string
}


interface aliyanType extends rohanType{
  cars: string[]
}


let aliyan:aliyanType = {
  name: "Aliyan Jabbar Khan",
  age : 16,
  class: 11,
  pass : true ,
  salary : "theek thaak" ,
  cars : ["Ferrari","Buggati","Corolla","Civic"]
}

interface aliyanType {
  privateJet?: boolean
}

let futureAliyan : aliyanType = {
  name: "Aliyan Jabbar Khan",
  age : 16,
  class: 11,
  pass : true ,
  salary : "theek thaak" ,
  cars : ["Ferrari","Buggati","Corolla","Civic"],
  privateJet: true    

}