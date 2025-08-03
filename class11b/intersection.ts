// Intersection means do ya do se zyada types ya interfaces ko & ki madad se jodna

// using type and interface for intersection

type car1 = {name : string} //making a type 

interface car2 {make: string} //making a interface

type car3 = {model :number} //making a type

type car4 = car1 & car2 & car3 //making intersection of all types and interface //for intersection we can only use type not interface

let Car4: car4 = {
    name : "Corolla",
    make : "Toyota",
    model: 2019
}