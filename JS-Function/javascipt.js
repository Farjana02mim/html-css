//convert
//12 inch==1feet
// function inchToFeet(inch){
//     const feet = inch/12;
//     return feet;
// }

// const height = inchToFeet(75);
// console.log(height);

// function inchToFeet2(feet){
//      const feetFraction = feet/12;
//      const feetNumber = parseInt(feetFraction);
//      const inchRemaining = feet%12;
//      const result = feetNumber + ' ft ' + inchRemaining + 'inch';
//     return result;
// }


// const result = inchToFeet2(75);
// console.log(result);

//Leap year
// function isLeapYear(year){
//     if(year%100 !==0 && year%4===0 || year%400==0){
//         return true;
//     }
//     else{
//         return false;
//     }
// }
// const isLeap = isLeapYear(2001);
// console.log(isLeap);

//odd numbers average 
// function odd(){
//     let sum =0;
//     let count = 0;
//     for(const number of numbers){
//         if(number%2==1){
//             sum+=number;
//             count++;
//         }
//     }
//     const average = sum/count;
//     return average;
// }
// const numbers = [42, 13, 58, 65, 81, 7];
// const avg = odd(numbers);
// console.log(avg);

//duplicate value remove

// function noDuplicate(array){
//     const unique = [];
//     for(const item of array){
//         if(unique.includes(item) === false){
//             unique.push(item);
//         }
//     }
//     return unique;
// }
// const numbers = [23, 65, 76,45, 23, 76];
// const uniqueArray = noDuplicate(numbers);
// console.log(uniqueArray);

//math

//already ace,tai ata korbo na
// const Math = {
//     min: function min(num1, num2){
//         return num2;
//     }
// }

// const min = Math.min(45, 1, 54, 65);
// console.log(min);

// const max = Math.max(45, 1, 54, 65);
// console.log(max);

// console.log(Math.PI);
// console.log(Math.abs(5-10));
// console.log(Math.round(2.25));
// console.log(Math.round(2.85));
// console.log(Math.floor(2.9));
// console.log(Math.ceil(2.012));
// console.log(Math.random());
// console.log(Math.random()*10);

// const rand = Math.round(Math.random()*10);
// console.log(rand);

//date time

// const today = new Date();
// console.log(today);
// const date = new Date('2062-10-19');
// console.log(date.getMonth());
// console.log(date.getDay());

// const specificDay = new Date(2091,0,26);
// specificDay.setMonth(10);
// console.log(specificDay);

//swap
// let a = 5;
// let b = 7;
// // const temp = a;
// // a=b;
// // b = temp;
// // console.log(a,b);

// [a, b] = [b, a];
// console.log(a,b);

//part 2
//three number--max
// const num1 = 56;
// const num2 = 89;
// const num3 = 68;

// if(num1>num2 && num1>num3){
//     console.log(num1);
// }
// else if(num2>num1 && num2>num3){
//     console.log(num2);
// }else{
//     console.log(num3);
// }

// const maximum = Math.max(12,1,56,23);
// console.log(maximum);

// const heights = [65, 66, 68, 72, 78, 60, 65, 66];

// function getMax(numbers){
//     let max = numbers[0];
//     for(const num of numbers){
//         if(num>max){
//             max = num;
//         }
//     }
//     return max;
// }

// const max = getMax(heights);
// console.log(max);

//minimum number
// const heights = [65, 66, 68, 72, 78, 60, 65, 66];

// function getMin(numbers){
//     let min = numbers[0];
//     for(const num of numbers){
//         if(num<min){
//             min = num;
//         }
//     }
//     return min;
// }

// const min = getMin(heights);
// console.log(min);

//chair--3fit   table--10fit    bed--50fit
// function woodQuantity(chair, table, bed){
//     const perChairWood = 3;
//     const perTableWood = 10;
//     const perBedWood = 50;

//     const allChairWood = chair*perChairWood;
//     const allTableWood = table*perTableWood;
//     const allBedWood = bed*perBedWood;

//     const totalWood = allChairWood + allTableWood + allBedWood;
//     return totalWood;
// }

// const wood = woodQuantity(0, 0, 1);
// console.log(wood);

//phone with minimum cost

// const prices = [65000, 66000, 68000, 72000, 78000, 6000, 65000, 20009];

// function getMin(numbers){
//     let min = numbers[0];
//     for(const num of numbers){
//         if(num<min){
//             min = num;
//         }
//     }
//     return min;
// }
// const cheap = getMin(prices);
// console.log(cheap);

//object
// const phones = [
//     {name: 'Samsung', price: 20000, camera: '12mp', color: 'black'},
//     {name: 'Xoami', price: 18000, camera: '12mp', color: 'black'},
//     {name: 'Oppo', price: 30000, camera: '12mp', color: 'black'},
//     {name: 'Samsung', price: 40000, camera: '12mp', color: 'black'},
//     {name: 'Iphone', price: 120000, camera: '12mp', color: 'black'},
//     {name: 'Walton', price: 20000, camera: '12mp', color: 'black'},
//     {name: 'HTC', price: 20000, camera: '12mp', color: 'black'}
// ]

// function getCheapestPhone(mobiles){
//     let min = mobiles[0];
//     let max = mobiles[0];
//     for(const mobile of mobiles){
//         // if(mobile.price<min.price){
//         //     min = mobile;
//         // }
//         if(mobile.price>max.price){
//             max = mobile;
//         }
//     }
//     // return min;

//     return max;
// }

// const cheap = getCheapestPhone(phones);
// console.log(cheap);

//shopping cost
// const products = [
//     { name: 'chiruni', price: 100, Quantity: 2},
//     { name: 'shampoo', price: 300, Quantity: 8},
//     { name: 'shirt', price: 700, Quantity: 3},
//     { name: 'pant', price: 1200, Quantity: 2}
// ]

// function getShoppingTotal(products){
//     let total = 0;
//     for(const product of products){
//         const thisProductCost = product.price*product.Quantity;
//         total += thisProductCost;
//     }
//     return total;
// }

// const total = getShoppingTotal(products);
// console.log(total);

//discount calculation
// upto 100 --> 100  more than 101-200 --> 90    more than 200 --> 70

// function discountedPrice(quantity){
//     if(quantity<=100){
//         const total = quantity*100;
//         return total;
//     }else if(quantity<=200){
//         const total = quantity*90;
//         return total;
//     }else{
//         const total = quantity*70;
//         return total;
//     }

// }
// const total = discountedPrice(5);
// console.log(total);

//layerde discount

// function layerDiscountedPrice(quantity){
//     const first100Price = 100;
//     const second100Price = 90;
//     const above200Price = 70;

//     if(quantity<=100){
//         const total = quantity*first100Price;
//         return total;
//     }else if(quantity<=200){
//         const first100Total = 100*first100Price;
//         const remainingQuantity = quantity - 100;
//         const total = remainingQuantity*second100Price + first100Total;
//         return total;
//     }else{
//         const first100Total = 100*first100Price;
//         const second100Total = 100*second100Price;
//         const remainingQuantity = quantity - 200;
//         const total = remainingQuantity*above200Price + first100Total + second100Total ;
//         return total;
//     }

// }
// const total = layerDiscountedPrice(200);
// console.log(total);

//calculator
// function add(num1, num2){
//     return num1+num2;
// }
// function sub(num1, num2){
//     return num1-num2;
// }
// function mul(num1, num2){
//     return num1*num2;
// }
// function div(num1, num2){
//     return num1/num2;
// }

// function calculator(a,b,operation){
//     if(operation === 'add'){
//         const result = add(a,b);
//         return result;
//     }else if(operation === 'sub'){
//         const result = sub(a,b);
//         return result;
//     }else if(operation === 'mul'){
//         const result = mul(a,b);
//         return result;
//     }else if(operation === 'div'){
//         const result = div(a,b);
//         return result;
//     }else{
//         return 'Not valid'
//     }
// }

// const result = calculator(5,7,'add');
// console.log(result);

