// reducer method is uded to reduce all the array elements into a single value

// sume, avg, min, max, count, cart final value....

// sum of the numbers 
// ================

// array.reduce(function(accumulator, currentValue){

// }, initialValue)

// accumulator.... stores the previous result, (if we are providing the initial value, 
// then accumulator will take initital value as the start value)
// currentValue.... current array element
// initialValue.... starting value

// i wanted to sum of the numbers
let numbers = [10, 20, 30, 40, 50];

let result = numbers.reduce((acc, curr) => {
    return acc + curr
}, 5);
console.log(result)


// 1) 5 + 10 = 15;
// 2) 15 + 20 = 35;
// 3) 35 + 30 = 65
// 4) 65 + 40 = 105;
// 5) 105 + 50 = 155

