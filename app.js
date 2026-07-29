function calculate(operator) {

    let number1 = document.getElementById("num1").value;
    let number2 = document.getElementById("num2").value;
    let result = document.getElementById("result");

    if (number1 == "" || number2 == "") {
        result.innerHTML = "Result : Please enter both numbers";
        return;
    }

    number1 = Number(number1);
    number2 = Number(number2);

    let answer;

    if (operator == "+") {
        answer = number1 + number2;
    }

    else if (operator == "-") {
        answer = number1 - number2;
    }

    else if (operator == "*") {
        answer = number1 * number2;
    }

    else if (operator == "/") {

        if (number2 == 0) {
            result.innerHTML = "Result : Cannot divide by zero";
            return;
        }

        answer = number1 / number2;
    }

    else if (operator == "%") {
        answer = number1 % number2;
    }

    result.innerHTML = "Result : " + answer;

}

function clearData() {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerHTML = "Result : 0";

}