//player one name
const playerOneSection = document.getElementById("playerOneSection");
const playerOneInput = document.getElementById("playerOneInput");
const playerOneButton = document.getElementById("playerOneButton");
const playerOneErrorMessage = document.getElementById("playerOneErrorMessage");

//player one number
const playerOneNumberSection = document.getElementById(
  "playerOneNumberSection",
);
const playerOneNumberHeading = document.getElementById(
  "playerOneNumberHeading",
);
const playerOneNumberInput = document.getElementById("playerOneNumberInput");
const playerOneNumberButton = document.getElementById("playerOneNumberButton");
const playerOneNumberErrorMessage = document.getElementById(
  "playerOneNumberErrorMessage",
);

//player two name
const playerTwoSection = document.getElementById("playerTwoSection");
const playerTwoHeading = document.getElementById("playerTwoHeading");
const playerTwoInput = document.getElementById("playerTwoInput");
const playerTwoButton = document.getElementById("playerTwoButton");
const playerTwoErrorMessage = document.getElementById("playerTwoErrorMessage");

//player two number
const playerTwoNumberSection = document.getElementById(
  "playerTwoNumberSection",
);
const playerTwoNumberHeading = document.getElementById(
  "playerTwoNumberHeading",
);
const playerTwoNumberInput = document.getElementById("playerTwoNumberInput");
const playerTwoNumberButton = document.getElementById("playerTwoNumberButton");
const playerTwoNumberErrorMessage = document.getElementById(
  "playerTwoNumberErrorMessage",
);

//result
const resultSection = document.getElementById("resultSection");
const resultHeading = document.getElementById("resultHeading");
const resultWinPlayerName = document.getElementById("resultWinPlayerName");

//for all funtions
let nameOne = "";
let nameTwo = "";
let numberOne = "";

//player one name input
playerOneButton.addEventListener("click", () => {
  nameOne = playerOneInput.value.trim();
  if (nameOne === "" || /\d/.test(nameOne)) {
    if (nameOne === "") {
      playerOneErrorMessage.innerText = `Name is missing`;
      playerOneErrorMessage.removeAttribute("hidden");
    } else if (/\d/.test(nameOne) == true) {
      playerOneErrorMessage.innerText = `Don't add number`;
      playerOneErrorMessage.removeAttribute("hidden");
    }
  } else {
    playerOneSection.setAttribute("hidden", true);
    playerOneNumberSection.removeAttribute("hidden");
    playerOneNumberHeading.innerText = `Hello ${nameOne}`;
  }
});

//player one number input
playerOneNumberButton.addEventListener("click", () => {
  numberOne = playerOneNumberInput.value.trim();
  if (numberOne == "" || isNaN(numberOne)) {
    playerOneNumberErrorMessage.removeAttribute("hidden");
  } else {
    playerOneNumberSection.setAttribute("hidden", true);
    playerTwoSection.removeAttribute("hidden");
  }
});

//player two name
playerTwoButton.addEventListener("click", () => {
  nameTwo = playerTwoInput.value.trim();
  if (nameTwo === "" || /\d/.test(nameTwo)) {
    if (nameTwo === "") {
      playerTwoErrorMessage.innerText = `Name Is Missing`;
      playerTwoErrorMessage.removeAttribute("hidden");
    } else if (/\d/.test(nameTwo) == true) {
      playerTwoErrorMessage.innerText = `Don't add number`;
      playerTwoErrorMessage.removeAttribute("hidden");
    }
  } else {
    playerTwoSection.setAttribute("hidden", true);
    playerTwoNumberSection.removeAttribute("hidden");
    playerTwoNumberHeading.innerText = `hello ${nameTwo}`;
  }
});

//player two number
playerTwoNumberButton.addEventListener("click", () => {
  let numberTwo = playerTwoNumberInput.value.trim();
  if (numberTwo == "" || isNaN(numberTwo)) {
    playerTwoNumberErrorMessage.removeAttribute("hidden");
  } else {
    playerTwoNumberSection.setAttribute("hidden", true);
    resultSection.removeAttribute("hidden");
    //result
    if (numberOne == numberTwo) {
      resultWinPlayerName.innerText = `Congratulation ${nameTwo} is win`;
      resultWinPlayerName.removeAttribute("hidden");
    } else {
      resultWinPlayerName.innerText = `Congratulation, ${nameOne} is win`;
      resultWinPlayerName.removeAttribute("hidden");
    }
  }
});
