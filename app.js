/*-------------------------------- Variables --------------------------------*/
let firstInput = ''
let secondInput = ''
let operator = ''
//storing values for both inputs and the operator

/*------------------------ Cached Element References ------------------------*/
const displayElement = document.querySelector('.display')
const buttons = document.querySelectorAll('.button')

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => 
{
  button.addEventListener('click', (event) => 
    {
        const value = event.target.innerText
//value of clicked button
//adding if statement for if the button is a number
        if (button.classList.contains('number')) 
        {
            firstInput += value
            displayUpdate(firstInput)
        } 
//adding else if statement for if the button is an operator
        else if (button.classList.contains('operator')) 
        {
            if (value === 'C') 
            {
                clearAll()
//adding button to clear all if C is pressed    
            }  
        else 
        {
//adding else statement to store the operator and first input when the second input is empty
            if (secondInput === '') 
            {
                secondInput = firstInput
                operator = value
                firstInput = ''
            }
        }
        }
//otherwise just perform the calculation
    else if (button.classList.contains('equals')) 
        {
            performCalculation()
        }
    })
})
/*-------------------------------- Functions --------------------------------*/

//function to update display
function displayUpdate(value) 
{
  displayElement.textContent = value
}

//function to perform the calculation
function performCalculation() 
{
  let result
//convert firstInput and secondInput to numbers using the number constructor, found here "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number"
  let firstNumber = Number(secondInput)
  let secondNumber = Number(firstInput)

//perform calculation based on the operator, plus, minus, multiply, divide
  if (operator === '+') 
    {
    result = firstNumber + secondNumber
    } 
  else if (operator === '-') 
    {
    result = firstNumber - secondNumber
    } 
  else if (operator === '*')
    {
    result = firstNumber * secondNumber
    } 
  else if (operator === '/')
    {
    if (secondNumber === 0) 
        {
        result = 'Error'
//in case user tries to divide a number by 0 
        } 
    else
        {
      result = firstNumber / secondNumber
        }
    }
    firstInput = result.toString()
//converts the result back to string
    secondInput = ''
    operator = ''
//resetting both inputs     
    displayUpdate(firstInput)
}
//clear all and reset function
function clearAll()
{
    firstInput = ''
    secondInput = ''
    operator = ''
    displayUpdate('')
}