let arr = ['aam', 'jam', 'lichu', 'kola', 'angur'];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 'jam') {
    arr[i] = 'jambura';
  }
}

console.log(arr);

let fruits = ["apple", "banana", "mango"];
fruits[2] = "jambura";

console.log(fruits);
let newarr= arr.concat(fruits);
console.log(newarr);

