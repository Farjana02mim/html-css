// const age = 12;

// if(age>=12){
//     console.log('mim');
// }
// else{
//     console.log('hasib');
// }

// age>=18 ? console.log('mim') : console.log('hasib')

let salary = 25000;
const isBCS = true;

// if(isBCS === true){
//     salary = 0;
// }
// else{
//     salary+=100;
// }
// console.log(salary);

// salary = isBCS === true ? 0 : salary + 100;
// if(isBCS === true){
//     if(salary>1000){
//         salary=salary/2;
//     }
//     else{
//         salary = 0;
//     }
// }
// else{
//     salary+=100;
// }

salary = isBCS === true ? salary>1000? salary/2: 0 : salary + 100;

console.log(salary);