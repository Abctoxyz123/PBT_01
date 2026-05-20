
let randomNumber = Math.floor(Math.random() * 100) + 1;

let maxTurns = 7;
let count = 0;

let guessedNumbers = [];

while (count < maxTurns) {

  let input = prompt("Nhập số từ 1-100:");

  // Cancel60
  if (input === null) {
    alert("Đã thoát game!");
    break;
  }

  let guess = Number(input);

  // Validate
  if (
    isNaN(guess) ||
    guess < 1 ||
    guess > 100 ||
    !Number.isInteger(guess)
  ) {
    alert("Chỉ được nhập số nguyên từ 1-100!");
    continue;
  }

  // Kiểm tra đoán trùng
  let duplicated = false;

  for (let i = 0; i < guessedNumbers.length; i++) {
    if (guessedNumbers[i] === guess) {
      duplicated = true;
      break;
    }
  }

  if (duplicated) {
    alert("Bạn đã đoán số này rồi!");
    continue;
  }

  guessedNumbers.push(guess);

  count++;

  // Kiểm tra đúng sai
  if (guess === randomNumber) {
    alert(`Đúng rồi! Bạn đoán đúng sau ${count} lần!`);
    break;
  } else if (guess < randomNumber) {
    alert("Cao hơn!");
  } else {
    alert("Thấp hơn!");
  }

  // Hết lượt
  if (count === maxTurns) {
    alert(`Hết lượt! Đáp án là ${randomNumber}`);
  }
}