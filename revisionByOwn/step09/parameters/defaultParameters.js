//Named function with optional and default parameters
//(Note that the parameter type will be optional when used with default value)
function buildName(firstName, lastName) {
    if (lastName === void 0) { lastName = "Khan"; }
    if (lastName)
        return firstName + " " + lastName;
    else
        return firstName;
}
var result1 = buildName("Bob"); //works correctly because last parameter is optional
// let result2 = buildName("Bob", "Adams", "Sr.");  //error, too many parameters
var result3 = buildName("Bob", "Adams"); //correct
// console.log(result3) //Bob adams
// console.log(result1) //Bob khan
//anonymous function type with defult parameters 
//(Note that the parameter type will be optional when used with defult value)
var buildName1 = function (firstName, lastName) {
    if (lastName === void 0) { lastName = "Khan"; }
    if (lastName)
        return firstName + " " + lastName;
    else
        return firstName;
};
// practice:
var buildingName = function (fName, lName) {
    if (lName === void 0) { lName = "khan"; }
    return fName + " " + lName;
};
console.log(buildingName("ALIYAN"));
