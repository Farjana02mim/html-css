const numbers = [12, 22, 54, 65];
console.log(numbers.length);
console.log(numbers[0]);
numbers.push(50);
numbers.pop();
console.log(numbers);

numbers.shift();
numbers.unshift(12);
console.log(numbers);

console.log(numbers.includes(12));
console.log(Array.isArray(numbers));