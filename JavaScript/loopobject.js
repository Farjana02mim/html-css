const computer = {
    brand: 'hp',
    price: 23000,
    processor: 'intel',
    color: 'blue'
}

// for(const prop in computer){
//     console.log(prop);
// }
const keys = Object.keys(computer);
for(const key of computer){
    console.log(key, computer[key]);
}