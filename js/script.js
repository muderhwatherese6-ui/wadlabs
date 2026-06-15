let age = 20;
var course = "BBIT";
const university = "Strathmore";

//Redeclare
//let age = 40;
var course = "BBIT";
//const university = "Strathmore";

//Redeclare
//let age = 40;

//Redeclare
var course = "ICS";

//Re-assign
age = 40;
course = "ICS";

let time; // declared outside the block

if(true){
    time = "11:30";
    var day ="4th";
    //const year = 2026;
}

console.log(time);

//scope (const , let-block) var ,global

// function defination

/**
 * A function that calculates the area of a rectangle
 * @param {int} height
 * @param {int} width
 * @returns {int} area
 */

function calculateArea(height ,width){

    if(height == null){
        console.log('height missing!')
    }else if(width == null){
        console.log('width missing!')
    }else{
        let area = height * width
        return area
    }

   //console.log("function calculateArea")
   //alert("Function called/executed");
}

//return a value is NOT printing out
// execution - called

console.log(calculateArea(20,3)) //one output 60
console.log(calculateArea(20))//one output width mmissing
console.log(calculateArea()) //height missing or??

//function expression
const add = function(number_1, number_2){
    return number_1 +number_2

}
console.log( add(4,2) )
//arrow functions
const multiply = (x,y) => x * y;

console.log(multiply(2,5));
/**Javascript Arrays (related) */
const scores =[45,56,67,67,78];
//access array_name[index]

//78
console.log(scores[4]);
//67
console.log(scores[2]);
//45
console.log(scores[1]);
//56
console.log(scores[0]);
let student_names = ["omondi","wafula","kiprotich","nyambane","toipan"];
//print out kiprotich on the console window
console.log(student_names[2]);

let governors = [
  [47,"Jonson Sakaja"],
  [1,"Abdullswamad Sherrif"],
  [21,"Irungu Kang'ata"]
];
//The governor of county number 1 is Abdullswamad Sherrif
console.log("The governor of county number" ,governors[1][0]," is " ,governors[1][1]);
//map (perform an operation on each element)
let doubled = scores.map(x => x * 2); //multiply each score by 2
console.log(doubled);

//properties
//The class has j students (student_names)
console.log("The class has ", student_names.length, " students");

//Kenya has b governors
console.log("Kenya has " ,governors.length, " governors");

//for
for(let index in scores){
    console.log(scores[index]);
}
//for of
for(let score of scores){
    console.log(score);
}

//forEach
scores.forEach(function(score){
    console.log("score: ",score);
});

const student = {
    name: "Alice",
    age: 20,
    passed: true,
    grade: 'A',
    "admission number": 183380,
    course: "BBIT",
    group: "2A",
    attendance: 20,
    addAttendance: function(){
        this.attendance = this.attendance + 1;
        //this.attendance +1;
    }
};

//accessing items
//student name
console.log ('My name is' ,
     student.name,"from ",
    student["admission number"],
    " university"
);

// a method in the object
student.addAttendance(); //add attendance by 1
console.log(student.attendance); //21

//array of objects
let bbit_2b_students =  [
    {adm: 223251, name: "Blessing"},
    {adm: 192977, name: "Ryan"},
    {adm: 222024, name: "Ambrose"},
    {adm: 220941, name: "Neema"}
];
//Print out the names of all students in bbit 2b using a loop
bbit_2b_students.forEach(function(student){
    console.log(student.name);
});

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

//Elements on our page (variables)
const heading = document.querySelector("#mainHeading");
console.log(heading);
const previewImage = document.querySelector("img");
console.log(previewImage);
const aboutSection = document.getElementById('about');
console.log(aboutSection);

//all the sections
const allSections = document.querySelectorAll('section');
console.log(allSections);

const allNavLinks = document.querySelectorAll('nav a');
console.log(allNavLinks);

//getting an element
let aboutParagraph = document.querySelector("#about p");

//change its text
aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "red";