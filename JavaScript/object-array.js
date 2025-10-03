const numbers = [1,2,3,6,5,9];
const players = [{}, {}, {}];

const employees = [
    { name: 'asik', designation: 'content-writer', salary: 20000},
    { name: 'atik', designation: 'bontent-writer', salary: 10000},
    { name: 'acik', designation: 'developer', salary: 2000}
]

// console.log(employees[0].salary);

// for(const employee of employees){
//     console.log(employee);
// }

// for(const employee of employees){
//     const person =employee;
//     const personInfo = person.name + ' ' + person.salary;
//     console.log(personInfo);
// }
// //2D array
// const mark = [
//     [4,6,3],
//     [8,5,3],
//     [7,6,8,9]
// ]
// console.log(mark[0][0]);

//copy

//normal variable not changed
// let price = 20;
// let comp_price =price;

// price=1;
// console.log(comp_price);
// console.log(price);

//non-primitive changed(array,object)
const product = [25,25,25];
// const comp_product = product;

// comp_product[0]=10;
// product[1]=30;
// console.log(product);
// console.log(comp_product);

//easy way for copy an array
const new_p = [...product];
console.log(new_p);

const new_pro = [].concat(product);
console.log(new_pro);

const new_product = Array.from(product);
console.log(new_product);

new_product.push(87);
console.log(new_product);




