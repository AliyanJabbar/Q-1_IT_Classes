import a from "./first.js";

import { b, c as d } from "./second.js";

console.log(a); //Output: ali
console.log(b); //Output: 2
console.log(d); //Output: 5 // because now c is d

// importing inquirer and chalk libraries

import inquirer from "inquirer";
import chalk from "chalk";

let answer = await inquirer.prompt({
  name: "name",
  type: "input",
  message: "Write your name...",
});
console.log(chalk.red(`YOUR NAME IS ${answer.name}`));
