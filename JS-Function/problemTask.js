//par 1 problem 1
// Write a function to convert temperature from Celsius to Fahrenheit.
// function conversion(celcius){
//     let faren = celcius*(9/5)+32;
//     return faren;
// }
// const temperature = conversion(24);
// console.log(temperature);

//problem 2
// You are given an array of numbers. Count how many times the a number is repeated in the array.
// sample-input: numbers = [5,6,11,12,98, 5]
// find: 5
// output: 2
// sample-input:
// numbers = [5,6,11,12,98, 5]
// find: 25
// output: 0

// function count(num, search){
//     let Count = 0;
//     for(let number of num){
//         if(number == search){
//             Count ++;
//         }
//     }
//     return Count;
// }

// const numbers = [5,6,11,12,98, 5];
// const find = 25;
// const output = count(numbers ,find);
// console.log(output);

//problem 3
// Write a function to count the number of vowels in a string.

// function countVowels(str) {
//     str = str.toLowerCase();

//     let count = 0;
//     let vowels = "aeiou";

//     for (let char of str) {
//         if (vowels.includes(char)) {
//             count++;
//         }
//     }

//     return count;
// }
// console.log(countVowels("Hello World"));

//problem 4
// Write a function to find the longest word in a given string.
// sample-input: I am learning Programming to become a programmer
// sample-output: Programming

// function findLongestWord(str) {
//     let words = str.split(" ");
//     let longest = "";

//     for (let word of words) {
//         if (word.length > longest.length) {
//             longest = word;
//         }
//     }
//     return longest;
// }

// let input = "I am learning Programming to become a programmer";
// console.log(findLongestWord(input));

//problem 5
//Generate a random number between 10 to 20.

// let min = 10;
// let max = 20;
// let random_number = Math.floor(Math.random() * (max - min + 1)) + min; //max-min+1=11 __ 0 thake less than 11 porjonto nibe.... + min __ 11 thake 21 er ag porjonto
// console.log(random_number);

// let randomDecimal = Math.random() * (20 - 10) + 10;
// console.log(randomDecimal);


//part 2 problem 1
// Find the lowest number in the array below.
// const heights2 = [167, 190, 120, 165, 137];

// const heights2 = [167, 190, 120, 165, 137];
// function getMin(numbers){
//      let min = numbers[0];
//      for(const num of numbers){
//          if(num<min){
//              min = num;
//          }
//      }
//      return min;
//  }

//  const min = getMin(heights2);
//  console.log(min);

//problem 2
// Find the friend with the smallest name.
// const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

// const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

// let smallest = heights2[0];

// for (let i = 1; i < heights2.length; i++) {
//     if (heights2[i].length < smallest.length) {
//         smallest = heights2[i];
//     }
// }

// console.log(smallest); 

//problem 3
// Your task is to calculate the total budget required to buy electronics:
//     laptop = 35000 tk
//     tablet = 15000 tk
//     mobile = 20000 tk
// Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets, and mobile and returns the total money required.

// function calculateElectronicsBudget(laptops, tablets, mobiles){
//     const laptop = 35000;
//     const tablet = 15000 ;
//     const mobile = 20000;

//     const allLaptop = laptops*laptop;
//     const allTablet = tablets*tablet;
//     const allMobiles = mobiles*mobile;

//     const total = allLaptop + allTablet + allMobiles;
//     return total;
// }

// const cost = calculateElectronicsBudget(0, 0, 1);
// console.log(cost);

//problem 3
// You are given an array of phone objects, each containing information about the model, brand, and price. Your task is to write a JavaScript function named findAveragePhonePrice that takes this array as input and returns the average price of phone.

// Input


//     const phones = [
//         { model: "PhoneA", brand: "Iphone", price: 95000 },
//         { model: "PhoneB", brand: "Samsung", price: 40000 },
//         { model: "PhoneC", brand: "Oppo", price: 26000 },
//         { model: "PhoneD", brand: "Nokia", price: 35000 },
//         { model: "PhoneE", brand: "Iphone", price: 105000 },
//         { model: "PhoneF", brand: "HTC", price: 48000 },
//     ];

//  const phones = [
//         { model: "PhoneA", brand: "Iphone", price: 95000 },
//         { model: "PhoneB", brand: "Samsung", price: 40000 },
//         { model: "PhoneC", brand: "Oppo", price: 26000 },
//         { model: "PhoneD", brand: "Nokia", price: 35000 },
//         { model: "PhoneE", brand: "Iphone", price: 105000 },
//         { model: "PhoneF", brand: "HTC", price: 48000 },
//     ];

//     function findAveragePhonePrice(phones){
//         let sum = 0;
//         for(let phone of phones){
//             sum += phone.price;
//         }
//         return sum/phones.length;
//     }
//     console.log(findAveragePhonePrice(phones)); 

//problem 5
// For each employee their current salary is calculated by multiplying yearly increment with experience then adding the result to the starting salary. Now calculate is the total salary has to be provided by the company in a month.

//  const employees = [
//             { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
//             { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
//             { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
//             { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
//         ];

const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];

function totalMonthlySalary(employees) {
    let total = 0;

    for (let employee of employees) {
        let currentSalary = (employee.experience * employee.increment) + employee.starting;
        total += currentSalary;
    }

    return total;
}

console.log(totalMonthlySalary(employees));
