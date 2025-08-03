import chalk from 'chalk';
import inquirer from 'inquirer'

// 1.Calculator:
// let userInput = await inquirer.prompt([
//     {
//         name:"firstNumber",
//         type:"number",
//         message: chalk.blue("What is your first Number")
//     },
//     {
//         name:"secondNumber",
//         type:"number",
//         message: chalk.blue("What is your second Number")
//     },
//     {
//         name: "operation",
//         type: "list",
//         message: chalk.bgRed("Select one operation:"),
//         choices: ["+","-","*","/"]
//     }
// ])

// switch(true){
//     case(userInput.operation == "+"):
//     console.log(chalk.greenBright(userInput.firstNumber + userInput.secondNumber))
//     break
//     case(userInput.operation == "-"):
//     console.log(chalk.greenBright(userInput.firstNumber - userInput.secondNumber))
//     break
//     case(userInput.operation == "*"):
//     console.log(chalk.greenBright(userInput.firstNumber * userInput.secondNumber))
//     break 
//     case (userInput.operation == "/"):
//         console.log(chalk.greenBright(userInput.firstNumber / userInput.secondNumber))

//     break 

//     default : 
//     console.log(chalk.bgGreenBright("Invalid Operation"))
// }

// 2.Number Guessing game: 

// let userInput = await inquirer.prompt(
//     {
//       name: "userNumber",
//       type:"number",
//       message: chalk.bgBlue("Guess a number between 1-5")
//     }
// )

// let randomNumber = Math.floor(Math.random()*6)+1

// switch(true){
//     case(randomNumber == userInput.userNumber):
//     console.log(chalk.greenBright("You Guessed The Right Number!!!"))
//     break 
//     case(randomNumber !== userInput.userNumber):
//     console.log(chalk.bgRedBright("You Guessed The Wrong Number!!!"))
//     break 
//     default:
//         console.log("Something went wrong.")
// }