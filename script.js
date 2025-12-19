const selectionButtons = document.querySelectorAll("[data-selection]");
const yourScoreSpan = document.querySelector("[data-your-score]");
const computerScoreSpan = document.querySelector("[data-computer-score]");
const yourChoiceDiv = document.getElementById("your-choice");
const computerChoiceDiv = document.getElementById("computer-choice");
const message = document.getElementById("message");
const resetBtn = document.getElementById("reset");

const SELECTIONS = [
  { name: "rock", emoji: "✊", beats: "scissors" },
  { name: "paper", emoji: "✋", beats: "rock" },
  { name: "scissors", emoji: "✌", beats: "paper" },
];

selectionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selection = SELECTIONS.find(
      (s) => s.name === button.dataset.selection
    );
    playRound(selection);
  });
});

function playRound(playerSelection) {
  const computerSelection = randomSelection();

  yourChoiceDiv.textContent = playerSelection.emoji;
  computerChoiceDiv.textContent = computerSelection.emoji;

  if (isWinner(playerSelection, computerSelection)) {
    message.textContent = "You Win! 🎉";
    yourScoreSpan.textContent++;
  } else if (isWinner(computerSelection, playerSelection)) {
    message.textContent = "You Lose 😢";
    computerScoreSpan.textContent++;
  } else {
    message.textContent = "It’s a Draw 😐";
  }
}

function isWinner(selection, opponent) {
  return selection.beats === opponent.name;
}

function randomSelection() {
  return SELECTIONS[Math.floor(Math.random() * SELECTIONS.length)];
}

resetBtn.addEventListener("click", () => {
  yourScoreSpan.textContent = 0;
  computerScoreSpan.textContent = 0;
  yourChoiceDiv.textContent = "";
  computerChoiceDiv.textContent = "";
  message.textContent = "Make your move!";
});
