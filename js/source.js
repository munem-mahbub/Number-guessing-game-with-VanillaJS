let page1 = document.querySelector(".page1");
let page2 = document.querySelector(".page2");
let page3 = document.querySelector(".page3");
let page4 = document.querySelector(".page4");
let page5 = document.querySelector(".page5");
let input1 = document.querySelector("#input1");
let input2 = document.querySelector("#input2");
let input3 = document.querySelector("#input3");
let input5 = document.querySelector("#input5");
let player1 = document.querySelector("#player1");
let player2 = document.querySelector("#player2");
let player2Name = document.querySelector("#player2Name");
let inputSubmit1 = document.querySelector("#inputSubmit1");
let inputSubmit2 = document.querySelector("#inputSubmit2");
let inputSubmit3 = document.querySelector("#inputSubmit3");
let inputSubmit5 = document.querySelector("#inputSubmit5");
let errorMsg1 = document.querySelector("#errorMsg1");
let errorMsg2 = document.querySelector("#errorMsg2");
let errorMsg3 = document.querySelector("#errorMsg3");
let errorMsg5 = document.querySelector("#errorMsg5");
let errorMsg = document.querySelector(".errorMsg");
let finalResult = document.querySelector("#finalResult");
let input1a;
let input2a;
let input5a;
let input3a;

inputSubmit1.addEventListener("click", () => {
  input1a = Number(input1.value);
  errorMsg1.style.display = "block";
  if (input1.value === "") {
    errorMsg1.innerHTML = "Please, enter your name(Required)";
  } else if (input1a) {
    errorMsg1.innerHTML =
      "Please, enter a valid Name (Don't type just numbers)";
  } else {
    page1.style.display = "none";
    page2.style.display = "block";
    player1.innerHTML = "Welcome: " + input1.value + ". Enter your number";
  }
  setTimeout(() => {
    errorMsg1.style.display = "none";
  }, 2000);
});
console.log(input1a);

inputSubmit2.addEventListener("click", () => {
  input2a = Number(input2.value);
  errorMsg2.style.display = "block";
  if (input2.value === "") {
    errorMsg2.innerHTML = "Please, enter your number(Required)";
  } else if (input2a > 10 || input2a < 1) {
    errorMsg2.innerHTML = "Please, enter a number between 1 and 10";
  } else if (isNaN(input2a)) {
    errorMsg2.innerHTML = "Please, enter a number";
  } else {
    page2.style.display = "none";
    page5.style.display = "block";
    player2Name.innerHTML = "Player 2: Enter your name";
  }
  input2.value = "";
  setTimeout(() => {
    errorMsg2.style.display = "none";
  }, 2000);
});

inputSubmit5.addEventListener("click", () => {
  input5a = Number(input5.value);
  errorMsg5.style.display = "block";
  if (input5.value === "") {
    errorMsg5.innerHTML = "Please, enter your name(Required)";
  } else if (input5a) {
    errorMsg5.innerHTML =
      "Please, enter a valid Name (Don't input only numbers)";
  } else {
    page5.style.display = "none";
    page3.style.display = "block";
    player2.innerHTML = "Welcome: " + input5.value + ". Enter your number";
  }
  setTimeout(() => {
    errorMsg5.style.display = "none";
  }, 2000);
});
let lifeCount = 5;
inputSubmit3.addEventListener("click", () => {
  input3a = Number(input3.value);
  errorMsg3.style.display = "block";
  if (input3.value === "") {
    errorMsg3.innerHTML = "Please, enter your number(Required)";
  } else if (isNaN(input3a)) {
    errorMsg3.innerHTML = "Please, enter a number";
  } else if (input3a > 10 || input3a < 1) {
    errorMsg3.innerHTML = "Please, enter a number between 1 and 10";
  } else {
    if (input3a != input2a) {
      lifeCount--;
      errorMsg3.innerHTML = "You have " + lifeCount + " chances remaining";
    } else {
      page3.style.display = "none";
      page4.style.display = "block";
      finalResult.innerHTML =
        "Congratulations! You guessed it right & Player 2: " +
        input5.value +
        " win...";
    }
    if (lifeCount <= 0) {
      page3.style.display = "none";
      page4.style.display = "block";
      finalResult.innerHTML =
        "Player 1: " +
        input1.value +
        " wins & Player 2: " +
        input5.value +
        " loses";
    }
  }
  input3.value = "";
  setTimeout(() => {
    errorMsg3.style.display = "none";
  }, 2000);
});
