const buttons = document.querySelectorAll(".choice");

const resultText = document.getElementById("result");

const playerMove = document.getElementById("playerMove");
const enemyMove = document.getElementById("enemyMove");

const streakText = document.getElementById("streak");
const energyText = document.getElementById("energy");

const useEnergyBtn = document.getElementById("useEnergy");
const cancelEnemyBtn = document.getElementById("cancelEnemy");

let streak = 0;
let energy = 0;

let energyEvolution = false;
let cancelEnemyEvolution = false;

let unlocked = {
  meteoro:false,
  contrato:false,
  katana:false,
  cascavel:false
};

const normalChoices = [
  "pedra",
  "papel",
  "tesoura"
];

const allChoices = [
  "pedra",
  "papel",
  "tesoura",
  "meteoro",
  "contrato",
  "katana",
  "cascavel"
];

const rules = {

  pedra:["tesoura"],
  papel:["pedra"],
  tesoura:["papel"],

  meteoro:[
    "pedra",
    "papel",
    "tesoura",
    "katana"
  ],

  contrato:[
    "meteoro",
    "pedra"
  ],

  katana:[
    "papel",
    "contrato"
  ],

  cascavel:[
    "pedra",
    "papel",
    "meteoro",
    "contrato"
  ]
};

function updateUI(){

  streakText.innerText = streak;
  energyText.innerText = energy;
}

function unlockEvolution(){

  if(!unlocked.meteoro){

    unlocked.meteoro = true;

    document
      .querySelector(".meteoro")
      .classList.remove("hidden");

    alert("☄️ Meteoro desbloqueado!");

    return;
  }

  if(!unlocked.contrato){

    unlocked.contrato = true;

    document
      .querySelector(".contrato")
      .classList.remove("hidden");

    alert("📜 Contrato Infinito desbloqueado!");

    return;
  }

  if(!unlocked.katana){

    unlocked.katana = true;

    document
      .querySelector(".katana")
      .classList.remove("hidden");

    alert("🗡 Katana Suprema desbloqueada!");

    return;
  }

  if(
    unlocked.meteoro &&
    unlocked.contrato &&
    unlocked.katana &&
    !unlocked.cascavel
  ){

    unlocked.cascavel = true;

    document
      .querySelector(".cascavel")
      .classList.remove("hidden");

    alert("🐍 CASCAVEL DESBLOQUEADA!");
  }
}

function randomEnemyChoice(){

  let available = [...normalChoices];

  if(Math.random() > 0.5){

    if(unlocked.meteoro){
      available.push("meteoro");
    }

    if(unlocked.contrato){
      available.push("contrato");
    }

    if(unlocked.katana){
      available.push("katana");
    }

    if(unlocked.cascavel){
      available.push("cascavel");
    }
  }

  return available[
    Math.floor(Math.random() * available.length)
  ];
}

function playerWins(player, enemy){

  return rules[player] &&
         rules[player].includes(enemy);
}

function play(playerChoice){

  const enemyChoice = randomEnemyChoice();

  playerMove.innerHTML = `Você: <b>${playerChoice}</b>`;
  enemyMove.innerHTML = `Inimigo: <b>${enemyChoice}</b>`;

  if(playerChoice === enemyChoice){

    resultText.innerHTML = "⚔ EMPATE!";
    return;
  }

  if(playerWins(playerChoice, enemyChoice)){

    resultText.innerHTML = "🏆 VOCÊ GANHOU!";

    streak++;
    energy++;

    if(streak >= 3){

      unlockEvolution();

      streak = 0;
    }

  }else{

    resultText.innerHTML = "💀 VOCÊ PERDEU!";

    streak = 0;
  }

  updateUI();
}

buttons.forEach(button => {

  button.addEventListener("click", () => {

    if(button.classList.contains("hidden")){
      return;
    }

    const choice = button.dataset.choice;

    if(
      (
        choice === "meteoro" ||
        choice === "contrato" ||
        choice === "katana" ||
        choice === "cascavel"
      )
      &&
      !energyEvolution
      &&
      !unlocked[choice]
    ){

      alert("Evolução ainda bloqueada!");
      return;
    }

    play(choice);

    energyEvolution = false;
  });
});

useEnergyBtn.addEventListener("click", () => {

  if(energy >= 3){

    energy -= 3;

    energyEvolution = true;

    updateUI();

    alert("⚡ Você pode usar UMA evolução desbloqueada!");
  }
  else{

    alert("Energia insuficiente!");
  }
});

cancelEnemyBtn.addEventListener("click", () => {

  if(energy >= 3){

    energy -= 3;

    cancelEnemyEvolution = true;

    updateUI();

    alert("❌ Evolução inimiga será cancelada na próxima rodada!");
  }
  else{

    alert("Energia insuficiente!");
  }
});