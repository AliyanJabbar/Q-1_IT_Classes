// module = package = dependency
// inquirer is a third party package or module or library
// we use inquirer to take input from user. input means data
import inquirer from "inquirer";
let answer = await inquirer.prompt([
    //making an array as a parameter
    {
        name: "n1",
        type: "number",
        message: "write first number",
    },
    {
        name: "n2",
        type: "number",
        message: "write second number",
    },
    {
        name: "sign",
        type: "list",
        message: "select a sign to perform operation",
        choices: ["+", "*", "-", "/"]
    },
]);
switch (answer.sign) {
    case "+":
        {
            console.log(answer.n1 + answer.n2);
        }
        break;
    case "-":
        {
            console.log(answer.n1 - answer.n2);
        }
        break;
    case "*":
        {
            console.log(answer.n1 * answer.n2);
        }
        break;
    case "/":
        {
            console.log(answer.n1 / answer.n2);
        }
        break;
    default: {
        console.log("Invalid operation or number");
    }
}
