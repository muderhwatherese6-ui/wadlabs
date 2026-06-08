



let age = 20;
const university = "Strathmore University";
var course = "BBIT";
const year = 2026;

//re-decleared
//let age = 30;
//const university = "UoN";
//var course = "ICS";
// === ,==

//re-assigned
//university = "UoN";

//scope (const, let - block) var, global

//function definition
// year =2026;

/**
 * A function to calculate the area of a rectangle
 * @param {*} height 
 * @param {*} width 
 * @returns 
 */
function calculateArea(height, width) {
    if (height == nul){
        console.log("height  missing!")
    }else if (width == null){
    console.log("width missing!")
    }else {

    let area = height * width;
    return area;
}
// console.log("function calculateArea")
// alert("function called/executed")
}


// return a value is NOT printing out
// execution called
console.log (calculateArea(20,3) ) 
console.log (calculateArea(20) )
console.log (calculateArea() )

// function expression
const add = function (number_1, number_2) {
    return number_1 + number_2;
}
console.log(add(4, 2))

// arrow function
const multiply = (x ,y) => x * y;
console.log(multiply(2,5));













