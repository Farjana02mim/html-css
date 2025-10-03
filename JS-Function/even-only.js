function evenNumbersOnly(numbers){
    const even = [];
    for(const number of numbers){
        if(number%2===0){
            console.log(number);
            even.push(number);
        }
    }
     return even;
}

// const numbers = [5, 8, 91, 24, 6];
// const even = evenNumbersOnly(numbers);
// console.log('even numbers are ', even);

function sumOfNumber(numbers){
    console.log(numbers);
     let sum = 0;
    for(const number of numbers){
        if(number%2===0){
            console.log(number);
            sum+=number;
        }
  
    }
    return sum;
}
const numbs = [5, 8, 91, 24, 6];
const sum = sumOfNumber(numbs);
console.log('Sum ', sum);