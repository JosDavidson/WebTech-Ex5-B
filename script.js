function getNumbers() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  return { num1, num2 };
}

function add() {
  const { num1, num2 } = getNumbers();
  document.getElementById("result").value = num1 + num2;
}

function subtract() {
  const { num1, num2 } = getNumbers();
  document.getElementById("result").value = num1 - num2;
}

function multiply() {
  const { num1, num2 } = getNumbers();
  document.getElementById("result").value = num1 * num2;
}

function divide() {
  const { num1, num2 } = getNumbers();
  if (num2 === 0) {
    document.getElementById("result").value = "Cannot divide by zero";
  } else {
    document.getElementById("result").value = num1 / num2;
  }
}

function clearFields() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").value = "";
}
