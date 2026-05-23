// join: method converts all the array elmeents into a single string

let students = ["ram", "ravi", 'venkat'];
console.log(students)
let result = students.join(", ");
console.log(result)

//ex2
let address = ["hyderabad", "telangana", "india"];
let fullAddress = address.join("-");
console.log(fullAddress)

//ex3
let folders = ["users", "pictures", "class 4"];
let path = folders.join("/");
console.log(path)

// ==================================================
// splice method adds, removes or replaces elements in the array

// array.splice(startindex, deleteCount, item1, item2....)


let numbers = [10, 20, 30, 40];  //o/p: [10, 40]
numbers.splice(1, 2);
console.log(numbers)

// ex2> add new elements
let students = ["ram", "venkat", "ravi", "subbu", "jack"]; 
students.splice(1, 3, "sita", "john", "vijay", "sree");
console.log(students);


// slice method returns a portion of an array without changing the original array
// array.slice(start, end).
//startindex will be inclusive 
// endindex will be exclusive 

let students = ["ram", "venkat", "ravi", "subbu", "jack"];

let result = students.slice(0, 3);
console.log(result);


// copy array
let originalArrary = [10, 20, 30, 40];
let copiedArray = originalArrary.slice();
console.log(copiedArray.slice(1))