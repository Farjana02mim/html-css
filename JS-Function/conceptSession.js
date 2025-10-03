//task 1

// function sum(a,b){
//     let result = a+b;
//     return result;
// }
// function mul(a,b){
//     let result = a*b;
//     return result;
// }
// const num1 = 5;
// const num2 = 6;
// const result = sum(num1,num2) + mul(num1, num2);
// console.log(result);

//task 2
// function sumOfNumber(numbers){
//     if(Array.isArray(numbers)==false){
//         return 'Invalid';
//     }
//      let sum = 0;
//     for(const number of numbers){
//         if(typeof number!=='number'){
//             return 'Invalid';
//         }
//         sum+=number;
//     }
//     return sum;
// }
// const numbs = [54, 62, 12, 6];
// const sum = sumOfNumber(numbs);
// console.log(sum);

//task 3
// function vowelCount(str){
    
//     if(typeof str!=='string'){
//         return 'Invalid';
//     }
//     str = str.toLowerCase();
//     let count =0;
//     for(let i=0;i<str.length;i++){
//         if(str[i]=='a'|| str[i]=='e'|| str[i]=='i'|| str[i]=='o'|| str[i]=='u'){
//             count++;
//         }
//     }
//     return count;
// }
// const text = ['amar sunar bangla'];
// const result = vowelCount(text);
// console.log(result);

//task 4
// function cashOut(money){
//     if(money<0 || typeof money !=='number'){
//         return 'Invalid';
//     }
    // let charge = money*(0.0175);
    // return charge;
    // or
    // let charge = money*(1.75/100);
    // let fixedCharge = charge.toFixed(4);
    // let finalCharge = parseFloat(fixedCharge);
    // return finalCharge;

    // return charge;
// }

// // console.log(cashOut);

//task 5
// function validContact(contact){
//     if(contact.length != 11 || contact.startsWith('01') == false || contact.includes(' ') == true ){
//         return false;
//     }
// return true;
// }
// console.log(validContact("018198 34567"));

// or

// function validContact(contact) {
//   if (typeof contact !== "string") {
//     return "Invalid";
//   }
//   if (
//     contact.length == 11 &&
//     contact.startsWith("01") == true &&
//     contact.includes(" ") != true
//   ) {
//     return true;
//   } else {
//     return false;
//   }
// }
// console.log(validContact("01819834567"));


// negative
// if (contact.length != 11) {
//     return false;
//   }
//   if (contact.startsWith("01") == false) {
//     return false;
//   }
//   if (contact.includes(" ") == true) {
//     return false;
//   }
//   return true;


//task 6
// function validProposal(person1, person2){
//     if(person1.gender == person2.gender){
//         return false;
//     }
//     else if((Math.abs(person1.age - person2.age))>7){
//         return false;
//     }else{
//         return true;
//     }
// }

// console.log(
//     validProposal(
//         {name: 'toya', gender: 'female', age: 24},
//         {name: 'toi', gender: 'male', age: 34}
//     )
// );

// or
// function validProposal(person1, person2) {
//   if (typeof person1 !== "object" || typeof person2 !== "object") {
//     return "Invalid";
//   }

//   if (person1.gender == person2.gender) {
//     // You have to write your code here
//     return false;
//   } else if (Math.abs(person1.age - person2.age) > 7) {
//     return false;
//   } else return true;
// }
// console.log(validProposal(1, { name: "bjoy", gender: "male", age: 32 }));


//task 7
// function calculateSleepTime(times){
//     let sum = 0;
//     for(let time of times){
//         sum+=time;
//     }
//     let sleepTime =sum;
//     let hour = Math.floor(sleepTime/3600);
//     let remainingTime = sleepTime%3600;
//     let minute = Math.floor(remainingTime/60);
//     remainingTime = remainingTime%60;

//     let result = {
//     hour: hour,
//     minute: minute,
//     second: remainingTime
// };
// return result;
// }

// console.log(calculateSleepTime([100,100,100]));