// Task-1:
// Count how many times a string has the letter a

let str1 = "banana and apple";
let count1 = 0;

for (let char of str1) {
    if (char === 'a') {
        count1++;
    }
}

console.log("Count of 'a':", count1);


// // Task-2:
// // Count how many times a string has the letter a or A

let str2 = "An Amazing Apple";
let count2 = 0;

for (let char of str2) {
    if (char === 'a' || char === 'A') {
        count2++;
    }
}

console.log("Count of 'a' or 'A':", count2);


// // Task-3:
// // Check whether a string contains all the vowels a, e, i, o, u

const vowels = ["a", "e", "i", "o", "u"];

const sampleString = "example string ox your";

let isAllVowelPresent = true;

for (let singleVowel of vowels) {

    const lowerStr = sampleString.toLowerCase();

    if (!lowerStr.includes(singleVowel)) {
        isAllVowelPresent = false;
    }
}

console.log(isAllVowelPresent);



// Task-4:
// If a given string has either x, replace x by y. if the given string has X, replace it by Y.
// Hint: You should be able to check whether x or X exists. After that, search online how to replace a character in a string.

let str4 = "eXample with x and X";

if (str4.includes('x') || str4.includes('X')) {
    str4 = str4.replaceAll('x', 'y');
    str4 = str4.replaceAll('X', 'Y');
    // str4 = str4.replace(/x/g, 'y').replace(/X/g, 'Y');

}

console.log("Modified string:", str4);


// Task-5:
// Capitalize Every first Letter of each word in a String

const currentSentence = "A quick brown fox jumps over the laze dog";

const words = currentSentence.split(" ");
const newWords = [];
// console.log(words);

for (let singleWord of words) {
    const chars = singleWord.split("");
    chars[0] = chars[0].toUpperCase();
    const newWord = chars.join("");
    newWords.push(newWord);

}

console.log(newWords.join(" "));