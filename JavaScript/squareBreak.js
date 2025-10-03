/* 
Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number (like 4, 9, 16, etc.)
*/

for (let i = 1; i <= 100; i++) {
    let isSquare = false;

    // Check all numbers from 1 to i to see if j*j == i
    for (let j = 1; j <= i; j++) {
        if (j * j === i) {
            isSquare = true;
            break;
        }
    }

    if (isSquare) {
        console.log("First square number found:", i);
        break;
    }

    console.log(i);
}
