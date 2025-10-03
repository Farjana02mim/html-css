var sentence = 'i am a good person';
// let reverse = '';
// for(const letter of sentence){
//     console.log(letter);
// }
// for(const letter of sentence){
//     reverse = letter+reverse;
// }
// console.log(reverse);

// for(let i=0;i<sentence.length;i++){
    // console.log(i);
    // console.log(sentence[i]);
//     const letter = sentence[i];
//     reverse = letter + reverse;
// }
// console.log(reverse);

// shortcut
// const reversed = sentence.split('').reverse().join('');
// console.log(reversed)

var temp = '';
for(var i=0;i<sentence.length;i++){
    temp=sentence[i] + temp;
}
console.log(temp);