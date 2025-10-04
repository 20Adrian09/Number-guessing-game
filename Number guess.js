const minNum = 1;
const maxNum = 100;
let randomNum = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);
let attempts = 0;

document.getElementById('submit').onclick = function () {
    let guessInput = document.getElementById('guess');
    let guess = Number(guessInput.value);

    if (isNaN(guess) || guess < minNum || guess > maxNum) {
        window.alert(`Please enter a number between ${minNum} and ${maxNum}`);
    } else {
        attempts++;
        if (guess > randomNum) {
            document.getElementById('result').textContent = "Too high! Try again.";
        } else if (guess < randomNum) {
            document.getElementById('result').textContent = "Too low! Try again.";
        } else {
            document.getElementById('result').textContent = `Congratulations! You guessed the number ${randomNum} in ${attempts} attempts.`;
            if (attempts <= 3) {
                document.getElementById('mesaj').textContent = "Te bagi la loto?";
            }
            else if (attempts <= 7) {
                document.getElementById('mesaj').textContent = "Bun, dar nu ești chiar Nostradamus.";
            }
            else if (attempts > 7 && attempts <= 10) {
                document.getElementById('mesaj').textContent = "Ai reușit, dar cu chin și jale.";
            }
            else {
                document.getElementById('mesaj').textContent = "Ai bătut recordul la încăpățânare.";
            }
        }
    }
};
document.getElementById('reset').onclick = function () {
    randomNum = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);
    attempts = 0;
    document.getElementById('result').textContent = '';
    document.getElementById('guess').value = '';
    document.getElementById('mesaj').textContent = '';
}