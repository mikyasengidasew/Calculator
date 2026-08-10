const darkThemeBtn = document.querySelector(".calc__theme-btn-1");
const lightThemeBtn = document.querySelector(".calc__theme-btn-2");
const paleThemeBtn = document.querySelector(".calc__theme-btn-3");

const display = document.getElementById("display");

const calcBtns = document.querySelectorAll(".calc__btn");
const digitBtns = document.querySelectorAll(".calc__btn--digit");
const operatorBtns = document.querySelectorAll(".calc__btn--operator");
const resetBtn = document.querySelector(".calc__btn--reset");
const deleteBtn = document.querySelector(".calc__btn--delete");
const equalsBtn = document.querySelector(".calc__btn--equals");

let strDigits = "";

let displayAll = [];
let digits = [];
let operators = [];
let joinOperators = "";
let joinDigits = "";

function clickDisplay() {
  digitBtns.forEach((digitBtn) => {
    digitBtn.addEventListener("click", () => {
      digits.push(digitBtn.textContent);
      makeString();
    });
  });

  deleteBtn.addEventListener("click", () => {
    deleteDisplay();
  });

  resetBtn.addEventListener("click", () => {
    resetDisplay();
  });
}

clickDisplay();

function deleteDisplay() {
  digits.pop();
  makeString();
}

function resetDisplay() {
  digits = [];
  makeString();
}

function makeString() {
  joinDigits = digits.join("");
  display.textContent = joinDigits;
}
