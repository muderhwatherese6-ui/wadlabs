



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


/** Javascript  Arrays (related) */

const scores = [45,56,67,67,78];

// access array_name[index]
//78
console.log(scores[4]);
//67
console.log(scores[2]);
//45
console.log(scores[0]);
//56
console.log(scores[1]);
let student_names = ["omondi","wafula","kiprotich","nyambane","toipan"];

//print out kirpotich on the console window 
console.log(student_names[2]);

let governors = [
    [47,"Johnson Sakaja"],
    [1,"Abdull swamad Sherrif"],
    [21,"Irungu Kang'ata"],

]

// the governor of county number 1 is Abdull swamad Sherrif
console.log("the governor of county number ", governors[1][0] ," is " , governors[1][1])

//map (perform an operation on each element)
scores.map(x => x * 2); //multiply each score by 2
console.log(doubled);

//properties
//The class has j students (students_names)
console.log ("The class has " , student_names.length , " students");

//Kenya has b governors
console.log("Kenya has " , governors.length , " governors");


//for in
for (let index in scores){
    console.log(scores[index]);
}
// for of
for (let score of scores){
    console.log(score);
} 
//for each
scores.forEach(function(score){
    console.log("score: " , score);
});

const students = {
    name: "Alice",
    age: 20,
    passed: true,
    grade: "A",
    'admission number': 183380,
    course: "BBIT",
    group: "2A",
    attendance: 20, 
        addAttendance:  function() {
            this.attendance += 1;
        }   
};

//accessing items
// student name
console.log ("My name is",
    students.name,"from",
    students["admission number"],
    "university"

);

// a method in the object 
students.addAttendance(); //add attendance by 1
console.log(students.attendance); //21

//array of objects
 let bbit_2b = [
    {adm: 223251, name: "Blessing"},
    {adm: 192977, name: "Ryan"},
    {adm: 222024, name: "Ambrose"},
    {adm: 220941, name: "Neema"}
 ];
 //print out the name of all students in bbit 2b using a loop
 bbit_2b_students.forEach(function(student){
    console.log(student.name);
 } );

 //@TODO : Show looping of objects

//getting the keys of an aboject as an array
console.log(Object.keys(student));

//getting the values of an object as an array
console.log(Object.values(student));

//getting both keys and values of an object as an array
console.log(Object.entries(student));

/* DOM - Document Object Model (tree-like) */
console.log(document);
console.log(document);

 //getting the keys of an object as an array
 console.log(student)

 //getting the values of an object as an array
  //console.log(student.values())

 //getting both keys and values of an object as an array
 //console.log(student.entries())

