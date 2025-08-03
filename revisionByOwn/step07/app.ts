// enum: //value do ge to index de ga , index do ge to value de ga , index ko define bhi karsakter hain 

// for Index: 
// enum Color {Red, Green, Blue};//starts with 0
// var c: Color = Color.Green;
// console.log(c)

// // for value and definig index: 
// enum Color1 {Red = 1, Green, Blue};
// var colorName: string = Color1[2];
// console.log(colorName);

// // for index and defining index: 
// enum Color2 {Red = 1, Green = 2, Blue = 4};//can assign values to all
// var colorIndex = Color2["Blue"];
// console.log(colorIndex);


// const enum: const enums dont allow us to access the value using index

const enum Color {Red, Green, Blue};//starts with 0
var c: Color = Color.Green;
console.log(c)

const enum Color1 {Red, Green, Blue};
// var colorName: string = Color[2]; //Not allowed with const enums
// console.log(colorName);

const enum Color2 {Red = 1, Green = 2, Blue = 4};//can assign values to all
var colorIndex = Color2["Blue"];
console.log(colorIndex);