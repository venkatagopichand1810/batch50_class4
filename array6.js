// includes method check whether an array contains the specific element
// it returns true if the element exists, false if the element does not exist 


let students = ["ravi", "ram", 'venkat'];

// check if ravi exists 
let result = students.includes("ravi");
console.log(result)


let products = ["mobile", "Laptop", "AC"];
let result1 = products.includes("cooler");
console.log(result1)

// ========================================

// concat...method combines two or more array into an new array

let classA = ["Ram", "sita"];
let classB = ["venkat", "sree"];

let allStudents = classA.concat(classB);
console.log(allStudents);

let accessories = ["watch", "headphones"];
let electronics = ["mobile", "laptop"];

let products = electronics.concat(accessories);

console.log(products);


// find().. method returns the first element that satisifes a condition 
let numbers = [11, 7, 15, 10, 20, 25];
let result = numbers.find((num) => {
    return num % 2 === 0
});
console.log(result)


// findIndex()... method returns the index position of the first matching elemenet
let numbers = [11, 7, 15, 10, 20, 25];
let result = numbers.findIndex((num) => {
    return num % 2 === 0
});
console.log(result)

// findLast.. method returns the last element that satisfies the condition 

let numbers = [2, 6, 8, 11, 7, 15, 10, 20, 25];
let result = numbers.findLast((num) => {
    return num % 2 === 0
});
console.log(result);

// findlastIndex: method returns the index of the last matching element

let numbers = [2, 6, 8, 11, 7, 15, 10, 20, 25, 28];
let result = numbers.findLastIndex((num) => {
    return num % 2 === 0
});
console.log(result);
