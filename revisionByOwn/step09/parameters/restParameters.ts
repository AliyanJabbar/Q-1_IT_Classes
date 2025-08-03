function buildName(firstName: string, ...restOfName: string[]) {//Named function with Rest parameters
	return firstName + " " + restOfName.join(" ");
}

var employeeName = buildName("Joseph", "Samuel", "Lucas", "MacKinzie");

// console.log(employeeName)


//anonymous function type with Rest parameters
var buildNameFun: (fname: string, ...rest: string[])=>string =
function (firstName: string, ...restOfName: string[]) {
	return firstName + " " + restOfName.join(" ");
}

//Note: Rest, optional and default parameters can only
// be at the end of the parameter list
											
	
// practice:

let buildingName = (fName: string, ...restNames:string[]) => {
if(restNames){
    return fName + " " + restNames
}else{
    return fName
}

}

let name1 = buildingName("ali","khan","jabbar","etc")

console.log(name1)