// Write a JavaScript code to reverse the array colors without using the reverse method.
// Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']
// Output:
// ['orange', 'yellow', 'green', 'blue', 'red']

// const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

// for(let i=colors.length-1; i>=0; i--){
//     console.log(colors[i]);
// }

// const reverse = [];

// for(let i=0; i<colors.length; i++){
//      console.log(colors[i]);
//      reverse.unshift(colors[i]);
//  }
//  console.log(reverse);

//  Write a JavaScript code to get the even numbers from an array using any looping technique.

// Input: const numbers = [12, 98, 5, 41, 23, 78, 46];

// Output:

// [12, 98, 76, 46]

// const numbers = [12, 98, 5, 41, 23, 78, 46];

// for(const number of numbers){
//         if(number%2===0){
//             console.log(number);
//         }
//  }

// Use a for...of loop to concatenate all the elements of an array into a single string.
// Input: var numbers = ['Tom', 'Tim', 'Tin', 'Tik']
// Output:
// 'TomTimTinTik' 

// var numbers = ['Tom', 'Tim', 'Tin', 'Tik'];
// let a = [];
// for (let name of numbers) {
//     a += name;
// }

// console.log(a);

// Reverse the words of a sentence. Only the position of the word will be reversed. check out the output
// Input: const statement = 'I am a hard working person'
// Output:
// 'person working hard a am I'

// const statement = 'I am a hard working person';
// const words = statement.split(" ");
// var newSentence = [];
// for(let i=words.length-1;i>=0;i--){
//     newSentence+=words[i] + ' ';
// }
// // var newSentence = statement.split(' ').reverse().join(' ');
// console.log(newSentence);

// Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.
// Input: [1, 2, 3]
// Expected Output:
// Original: [1, 2, 3] Copy: [99, 2, 3]

const a = [1,2,3];
// const b = a;
// b[0] = 99;
// console.log('original: ' + a);
// console.log('copy: ' + b); 

// const b = Array.from(a);
// b[0]=99;

// console.log('original: ' + a);
// console.log('copy: ' + b);

// Given an array of student objects, print each student’s name and marks.
// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]
// Expected ooutput:
// John scored 85
// Alice scored 90

let students = [
 { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
];

// let students = {
//    name: "John", marks: 85,
//   //  { name: "Alice", marks: 90 }
// };
// for(let data of students){
//     const person =data;
//     const personInfo = person.name + ' score ' + person.marks;
//     console.log(personInfo);
// }

// for(let data of students){
//     //dynamic
//     console.log(
//       `name: ${data.name}, marks: ${data.marks}`
//     )
// }

//for in
for(const key in students){
  console.log(key + '-' + students[key]);
}


// Given a 2D array, update the value at second row first item to 99 and print the updated array.

// input:

// [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]
// Expected Array:

// [
//   [1, 2],
//   [99, 4],
//   [5, 6]
// ]

// const mark = [
//    [1, 2],
//    [3, 4],
//    [5, 6]
//  ]

//  mark[1][0] = 99;
//  console.log(mark);