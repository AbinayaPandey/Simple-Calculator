const buttons = document.querySelectorAll(".button");
const display = document.querySelector('.calc-display');


let isCalculating = false;

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    // console.log(btn.innerText)
    let input = btn.innerText;

    if (input === "×") input = "*";
    if (input === "÷") input = "/";
    if (input === "−") input = "-";
    if (input === "^") input = "**";

    if (input === "%") {
      if (display.innerText !== "") {
        display.innerText = parseFloat(display.innerText) / 100;
        isCalculating = true;
      }
      return;
    }

    if (input === 'DEL'){
      display.innerText = display.innerText.slice(0, -1);
      return;
    }

    if (isCalculating){
      display.innerText = input;
      isCalculating = false;
    } else {
      display.innerText += input;
    }
  })
})


function clearDisplay(){
  display.innerText = '';
  isCalculating = false;
}

function calculate(){
  try{
  const total = eval(display.innerText);
  // console.log(`total: ${total}`);
  display.innerText = total;
  isCalculating = true;
  } catch {
    display.innerText = 'Error';
  }
} 