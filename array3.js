// filter: method creates the new array contaiing only the elements that satisyf the condition 

//ex: 1
let numbers = [10, 15, 20, 25, 30];
// filter only the even numbers
let evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;
})
console.log(evenNumbers)

//ex: 2
let marks = [35, 80, 25, 90, 40];
let passedStudents = marks.filter((mark) => {
    return mark >= 35
} )
console.log(passedStudents)

// ex; 3... filter expenseive proudcts
let prices = [500, 1500, 1000, 2500];
let expensiveProducts = prices.filter((price) => {
    return price > 2000
})
console.log(expensiveProducts)

// =======================================================
// every method checks whether all elements satisfy a condition 

//it returns true, if all the elements satisfy the condition
//it returns fasle, if at least one element fails

//ex1
let studentMarks = [40, 60, 90, 100];
// check all marks ok or not
let result = studentMarks.every((mark) => {
    return mark >= 35
})

console.log(result)

// ex2;
let stock = [10, 5, 0, 20];

let available = stock.every((item) => {
    return item > 0
})
console.log(available)

// ===============================================
// some method check whether at least one element satisifes a condition

// it returns true, if alleast one element satisfies condition 
// if returns false, if none satisy

let numbs = [10, 29, -5, 30];
let check = numbs.some((num) => {
    return num < 0
})
console.log(check)

let roles = ["user", "admin", "editor"];

// check the admin exists 
let adminExists = roles.some((role) => {
    return role === "admin"
})
console.log(adminExists)