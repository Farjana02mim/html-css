function guessNumber() {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    const guesses = [50, 75, 60, randomNumber];
    let attempts = 0;

    console.log(`Secret number (for demo): ${randomNumber}`);

    for (let guess of guesses) {
        attempts++;
        console.log(`Guess: ${guess}`);

        if (guess > randomNumber) {
            console.log("Too high! Guess again.");
        } else if (guess < randomNumber) {
            console.log("Too low! Guess again.");
        } else {
            console.log(`🎉 Congratulations! You guessed the correct number ${randomNumber} in ${attempts} attempts.`);
            break;
        }
    }
}

guessNumber();
