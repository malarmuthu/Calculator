function addNumbers(number1, number2) {
  return number1 + number2;
}
function subtractNumbers(number1, number2) {
  return number1 - number2;
}
function multiplyNumbers(number1, number2) {
  return number1 * number2;
}
function divideNumbers(number1, number2) {
  if (number2 === 0) {
    alert("Cannot divide by zero");
    return 0;
  }
  return number1 / number2;
}

function operate(number1, number2, operator) {
  let result = 0;
  if (operator === "+") {
    result = addNumbers(number1, number2);
  } else if (operator === "-") {
    result = subtractNumbers(number1, number2);
  } else if (operator === "*") {
    result = multiplyNumbers(number1, number2);
  } else if (operator === "/") {
    return divideNumbers(number1, number2);
  } else {
    console.error("Unknown operator:", operator);
    return 0;
  }
  return result;
}
function isOperator(input) {
  return ["+", "-", "*", "/", "="].includes(input);
}
function updateNumbers(value) {
  let resultsText = document.querySelector("#results");

  // If NOT operator → it's a number
  if (!isOperator(value)) {

    if (operator === "") {
      numberFirst += value;   // build first number
      resultsText.value = numberFirst;
    } else {
      numberSecond += value;  // build second number
      resultsText.value = numberSecond;
    }

  } else {

    if (value != "=") {

      if (numberSecond != "") {
        let result = operate(
          Number(numberFirst),
          Number(numberSecond),
          operator
        );
        let finalResult = 0;

        if (Number.isInteger(result)) {
          // no decimal → keep as is
          finalResult = result;
        } else {
          // has decimal → round
          finalResult = Number(result.toFixed(6));
        }

        console.log("Result:", finalResult);
        let resultsText = document.querySelector("#results");
        resultsText.value = finalResult;
        numberFirst = finalResult;
        numberSecond = "";
        operator = value;

      } else {
        operator = value;
      }


    } else if (value === "=") {
      let result = operate(
        Number(numberFirst),
        Number(numberSecond),
        operator
      );
      let finalResult = 0;

      if (Number.isInteger(result)) {
        // no decimal → keep as is
        finalResult = result;
      } else {
        // has decimal → round
        finalResult = Number(result.toFixed(6));
      }
      console.log("Result:", finalResult);
      let resultsText = document.querySelector("#results");
      resultsText.value = finalResult;

      // reset for next calculation
      numberFirst = "";
      numberSecond = "";
      operator = "";
    }
    else {
      // store operator
      operator = value;
    }
  }

  console.log("First:", numberFirst);
  console.log("Operator:", operator);
  console.log("Second:", numberSecond);
}

function clearValues() {
  numberFirst = "";
  numberSecond = "";
  operator = "";
  let resultsText = document.querySelector("#results");
  resultsText.value = 0;

}
function setResults() {
  let resultsText = document.querySelector("#results");
  resultsText.value = 0;
}

function handleBackspaceButton(){
  let resultsText = document.querySelector("#results");

  // If editing second number
  if (operator !== "" && numberSecond !== "") {
    numberSecond = numberSecond.slice(0, -1);

    if (numberSecond === "") {
      resultsText.value = "0";
    } else {
      resultsText.value = numberSecond;
    }

  } 
  // If editing first number
  else if (operator === "" && numberFirst !== "") {
    numberFirst = numberFirst.slice(0, -1);

    if (numberFirst === "") {
      resultsText.value = "0";
    } else {
      resultsText.value = numberFirst;
    }
  }

  console.log("First:", numberFirst);
  console.log("Operator:", operator);
  console.log("Second:", numberSecond);


}


let numberFirst = "";
let numberSecond = "";
let operator = "";
let value = "";
const clearButton = document.querySelector("#clearButton");
clearButton.addEventListener("click", () => {
  clearValues();
})
const backspaceButton = document.querySelector("#backSpace");
backspaceButton.addEventListener("click", () => {handleBackspaceButton();});
const numberButtons = document.querySelectorAll(".calculatorButtons");
numberButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    value = event.target.textContent.trim();
    console.log(value);
    updateNumbers(value);
  });

});