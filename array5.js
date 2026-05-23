// map> used to create the new array by tranforming every element in an existing array
// it loops each element in the given array and returns a modified value 

let numbers = [1, 2, 3, 4];

let values = numbers.map((num) => {
    return num + 10
});
console.log(values);


// ex: 2
let prices = [100, 200, 300, 400];

let finalPrices = prices.map((price) => {
    return price + 18
})
console.log(finalPrices);


let phoneNumbers = [987654367, 987654567];

let addCountryCode = phoneNumbers.map((number) => {
    return "+91 " + number
});
console.log(addCountryCode)