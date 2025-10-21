let playerName = prompt("Введіть своє ім’я:");
while (!playerName || playerName.trim().length === 0) {
  playerName = prompt("Будь ласка, введіть коректне ім’я:");
}
document.getElementById("player-name").textContent = `Гравець: ${playerName}`;

let playerScore = 0;
let computerScore = 0;

const playBtn = document.getElementById("play-btn");
const playerNumberEl = document.getElementById("player-number");
const computerNumberEl = document.getElementById("computer-number");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const messageEl = document.getElementById("message");

playBtn.addEventListener("click", () => {
  const playerNum = Math.floor(Math.random() * 20) + 1;
  const compNum = Math.floor(Math.random() * 20) + 1;

  playerNumberEl.textContent = playerNum;
  computerNumberEl.textContent = compNum;

  if (playerNum > compNum) {
    playerScore++;
    messageEl.textContent = `${playerName} виграв/ла цей раунд!`;
  } else if (compNum > playerNum) {
    computerScore++;
    messageEl.textContent = `Комп’ютер виграв цей раунд!`;
  } else {
    messageEl.textContent = "Однаково!!";
  }
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  if (playerScore === 3 || computerScore === 3) {
    const winner = playerScore === 3 ? playerName : "Комп’ютер";
    messageEl.textContent = `Ура! Переможець: ${winner}!`;
    playBtn.disabled = true;
    playBtn.textContent = "Гра завершена.Приходь ще!";
  }
});
