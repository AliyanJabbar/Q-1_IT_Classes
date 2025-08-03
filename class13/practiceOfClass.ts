class Fruit {
  name: string;
  taste: string;
  color: string;

  constructor(n: string, c: string, t: string) {
    this.name = n;
    this.taste = t;
    this.color = c;
  }

  classificationOfFruit() {
      console.log(
        `The ${this.name} is a ${this.color} color fruit with a ${this.taste} taste.`
      );
    }
 
}

class Vegetable extends Fruit {
  benefits :string[]
  
  constructor( n:string, c:string, t:string, b:string[]){
    super (n, c, t)
    this.benefits = b
    }

    classificationOfVegetable(){
      console.log(`${this.name} is a ${this.color} color vegetable with a ${this.taste} taste, which is ${this.benefits}.`)
    }
    }
    

    // making an object with class fruit: 
    
    const mangoFruit = new Fruit("Mango", "Yellow", "Sweet");
    console.table(mangoFruit);
    //output:
    // ┌─────────┬──────────┐
    // │ (index) │ Values   │
    // ├─────────┼──────────┤
    // │ name    │ 'Mango'  │
    // │ taste   │ 'Sweet'  │
    // │ color   │ 'Yellow' │
    // └─────────┴──────────┘
    
    // calling a method:
    mangoFruit.classificationOfFruit(); //output: The Mango is a Yellow color fruit with a Sweet taste.

    // making an object with class vegetable:

    const vegetable = new Vegetable ("cucumber", "green", "crispness of slightly sweet, faintly salty", ["Good for Hydration","Regulates Blood Pressure" , "Good for Digestion"])

    console.table(vegetable)
//output: 
// ┌──────────┬──────────────────────┬────────────────────────────┬──────────────────────┬──────────────────────────────────────────────┐
// │ (index)  │ 0                    │ 1                          │ 2                    │ Values                                       │
// ├──────────┼──────────────────────┼────────────────────────────┼──────────────────────┼──────────────────────────────────────────────┤
// │ name     │                      │                            │                      │ 'cucumber'                                   │
// │ taste    │                      │                            │                      │ 'crispness of slightly sweet, faintly salty' │
// │ color    │                      │                            │                      │ 'green'                                      │
// │ benefits │ 'Good for Hydration' │ 'Regulates Blood Pressure' │ 'Good for Digestion' │                                              │
// └──────────┴──────────────────────┴────────────────────────────┴──────────────────────┴──────────────────────────────────────────────┘

  // calling a method 
  vegetable.classificationOfVegetable() //output: cucumber is a green color vegetable with a crispness of slightly sweet, faintly salty taste, which is Good for Hydration,Regulates Blood Pressure,Good for Digestion.
