
// instead of createing many variables 

// let student1 = "venkat";
// let student2 = "ravi";
// let studnet3 = "ram";

// we can store all the values in one array

// let students = ['venkat', "ravi", "ram"];

// array is an ordered collection of values stored in the single variable

// array can store strings, numbers, booleans, objects, functions,

let students = ['venkat', "ravi", "ram"];
console.log(students)

let marks = [90, 85, 70, 100];
console.log(marks)

// mixed array
let data = ["venkat", 25, true];
console.log(data)


// index in arrays
// each value in an array has a position called index, 
// index starts from 0

// index of red: 0
//index of blue: 1
// index of green: 2

//accessing the array values
let colors = ["red","blue", "green"];
console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2]);



// changing the array values 
let fruits = ["apple", "banana" ,"mango"];
fruits[1] = "orange";
console.log(fruits)


// array length property
//length will give the toal number of elements
let mobiles = ["oppo", "vivo", "iphone"];
console.log(mobiles.length);


// we can create the empty array
let users = [];
users[0] = "admin";
users[1] = 'Manager';
console.log(users)

// not recommonded ... array using the constructor 

let nums = new Array(1, 2, 3, 4);
console.log(nums)


let onlineUsers = ["ravi", "ram", "venkat"];
console.log(onlineUsers[0]);
// add another user
onlineUsers[3] = "jack";
console.log(onlineUsers)


// array can store muliple values and position of the value will track 
// from the index, and the index will starts from "0" and access the 
// array values using array[index] 
// and we can use "Length" propety to find the length of the array

