// push method...adds one or more elements to the end of the array

//ex1: adding the new student 
let students = ["ram", "venkat"];
students.push("kiran");
console.log(students);


//ex:2 shopping cart
let cart = ["shoes", "t-shirt"];
cart.push("watch", "tv", "washing machine");
console.log(cart);

// pop method removes the last element from the array
//ex1: 
let products = ["mobile", "laptop", "watch"];
products.pop();
console.log(products)


// stack data
let stack = [10, 20, 30];
stack.pop(); //remove the top item
stack.pop();
stack.pop();
console.log(stack)

// shift method removes the first element from an array
let customers = ["ravi", "ram", "sita"];
customers.shift(); //first customer is served
console.log(customers)

// notification system 
let notifications = ["message1", "message2", "message3"];
notifications.shift();
notifications.shift();
console.log(notifications);


// unshift.... method adds one or more elements to the beginning of an array

let queue = ['sita', "venkat"];
queue.unshift("rama");
console.log(queue);


let news = ["post 2", "post 3"];
news.unshift("post 1");
console.log(news);

let tasks = ["complete homework", "watch movie"];
tasks.unshift("attend meeting");
console.log(tasks);

// push add the elemenet at the end 
// pop removes the element at the end 
// shift removes the element at the beginning
// unshift add the element at the beginning
