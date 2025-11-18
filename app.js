let number = 0;
const MyCounter = document.body.querySelector("h2");

function increment() {
  number++;

  if (number >= 10) {
    alert("bas kar bhai");
    return;
  }

  MyCounter.innerText = number;
}

function rest() {
  MyCounter.innerHTML = 0;
}

function decreament() {
  number -= 1;

  if (number <= -10) {
    alert("bas kar bhai");
    return;
  }

  MyCounter.innerText = number;
}
