const display = document.getElementById('input-text'); //p tag that holds the numbers
const numberButtons = document.querySelectorAll('.number-button'); //all buttons that input numbers
const operatorButtons = document.querySelectorAll('.operator-button'); //all buttons that have operators
const enterButton = document.getElementById('enter-button'); //enter button

let firstNum = "";
let secondNum = "";
let currentOperator = "";

//function updates the equation bar
function updateEquation(update){
    display.textContent += update;
}

function solveEquation(){
    //validates if there is an equation to solve
    if(!firstNum || !secondNum || !currentOperator){
        display.textContent = "Error, no equation, please try again.";
        return;
    }
    //adds = to equation
    display.textContent += '=';
    //turns the input values to numbers to use
    const a = parseFloat(firstNum);
    const b = parseFloat(secondNum);
    //complestes the operation
    switch(currentOperator){
        case '/':
        //makes sure the user doesn't divide by zero
        if(b === 0){
            display.textContent = "Error, cannot divide by zero.";
        }else{
            display.textContent += a/b;
        }
        break;
        case '*':
            display.textContent += a*b;
        break;
        case '-':
            display.textContent += a-b;
        break;
        case '+':
            display.textContent += a+b;
        break;
    }
    //resets variables for next calculation
    firstNum = "";
    secondNum = "";
    currentOperator = "";
}

//listener for number button clicks
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const number = button.textContent;
        if(firstNum === "" && secondNum === "" && currentOperator === ""){
            display.textContent = ""; // ← reset display at the start of a new equation
        }
        if(currentOperator === ""){
            firstNum += number;
            updateEquation(number);
        }else{
            secondNum += number;
            updateEquation(number);
        }
        
    });
});

//listener for opperator button clicks
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const operator = button.textContent;
        if(currentOperator === ""){
            currentOperator = operator;
            updateEquation(operator);
        }else{
            display.textContent = "Error, please try again.";
            firstNum = "";
            secondNum = "";
            currentOperator = "";
        }
        
    });
});

//listener for enter button
enterButton.addEventListener('click', solveEquation);