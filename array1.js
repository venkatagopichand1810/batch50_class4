// reverse

// reverse => reverses the order of the elements in an array

//ex1
let students = ["venkat", "sree", "ram"];
students.reverse(); //reverse the student order
console.log(students)

//ex2
let numbers = [1, 2, 3, 4, 5];
numbers.reverse();
console.log(numbers)

// sort()..methods sorts array elements alphabatically or numerically

let studentss = ["ram", "venkat", "vijay", "ajay", "chandu"];
studentss.sort();
console.log(studentss)

let nums = [10, 1, 100, 2, 200, 20, 300, 30, 3];
//nums.sort((a, b) => a - b ); //asc
nums.sort((a, b) => b - a); //desc
console.log(nums);


// fill method... fill all array elements with a static value

//ex: 1.
let attendance = ["", "", ""];
attendance.fill("Present");
console.log(attendance)

let marks = [0, 0, 0, 0, 0];
marks.fill(35);
console.log(marks)

let seats = ["", "", ""];
seats.fill("booked");
console.log(seats)