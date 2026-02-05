const diceA = document.getElementById("diceA");
const diceB = document.getElementById("diceB");
let scoreA = document.getElementById("scoreA");
let scoreB = document.getElementById("scoreB");

let scoreAPoints = 0;
let scoreBPoints = 0;

const rollDice = (player) => {
  const diceARandomNumber = Math.floor(Math.random() * (6 - 1 + 1) + 1);
  const diceBRandomNumber = Math.floor(Math.random() * (6 - 1 + 1) + 1);

  diceA.textContent = `${diceARandomNumber}`;
  diceB.textContent = `${diceBRandomNumber}`;

  player.textContent += `${scoreAPoints}`
};
