/* ANSWER: Before running the code i think that the error is in the line 11 because we are trying to declare 
decimalNumber with const, when it has been already declared in the function. */

/* When we run the code it identifies that the error is the line const decimalNumber = 0.5 
because is trying to declare the variable with the same name as the parameter. 
to solve this we delete that line, we keep the paramater and pass the 0.5 when we call the function*/
function convertToPercentage(decimalNumber) {
  const percentage = `${decimalNumber * 100}%`;
  return percentage;
}
console.log(convertToPercentage(0.5)); // "50%"
console.log(convertToPercentage(0.25)); // "25%"
