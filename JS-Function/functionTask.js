// Take four parameters. Multiply the four numbers and then return the result
// function fun(a, b, c, d){
//     let mul = a*b*c*d;
//     return mul;
// }
// const result = fun(3, 3, 3, 3);
// console.log(result);

// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

// function oddEven(num){
//     if(num%2==1){
//         let result = num*2;
//         return result;
//     }
//     else{
//         let result = num/2;
//         return result;
//     }
// }

// let result = oddEven(6);
// console.log(result);

// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// function make_avg(arr, size){
//      let sum = 0;
//     for (let i = 0; i < size; i++) {
//         sum += arr[i];
//     }
//     let avg = sum / size;
//     return avg;
// }
// let numbers = [10, 20, 30, 40, 50];
// let average = make_avg(numbers, numbers.length);
// console.log("Average:", average);

// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

// function count_zero(binaryString){
//     let count = 0;
//     for (let i = 0; i < binaryString.length; i++) {
//         if (binaryString[i] === '0') {
//             count++;
//         }
//     }
//     return count;
// }
// let result = count_zero("1010010");
// console.log(result);



// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd

// function oddEven(num){
//      if(num%2==1){
//          let result = 'odd';
//          return result;
//      }
//      else{
//          let result = 'even';
//          return result;
//      }
//  }

//  let result = oddEven(6);
//  console.log(result);

 //types of function
 /*
 *normal function   function name(){}
 *Arrow function    ()=>{}
 *Anonymous function    name nai
 *IIFE function     immediate processing
 */
// const arr = [10,20,30,40,50];
//  function findNumber(arr,num){
//      let result;
//      for(const el of arr ){
//         if(el===num){
//             result='found';
//             break;
//         }
//         else{
//             result='not';

//         }
//      }
//      return result;
//  }

//  let result = findNumber(arr,30);
//  console.log(result);

// (function(){
//     console.log('hello')
// })()

//sorting
const numbers = [20,40,10,3];
numbers.sort(function(a,b){
    return a-b;
    // console.log(a,b);
})
console.log(numbers);
