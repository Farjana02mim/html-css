function square(number){
    console.log(number);
}

square(4);

function doMath(num1,num2){
    const sum = num1 + num2;
    const diff = num1 - num2;
    const mull = sum*diff;
    const result = mull/2;
    return result;
}

const result = doMath(10, 5);
console.log(result);

function isEven(number){
    if(number%2===0){
        return true;
    }
    else{
        return false;
    }
}

console.log(isEven(20));

//for a given string tell me whether it has even number of characters or not

function evenSizedString(str){
    const size = str.length;
    console.log(str, size);
}
evenSizedString('Dhaka');
evenSizedString('faka');