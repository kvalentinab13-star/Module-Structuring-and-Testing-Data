/*ANSWER: I think that if we run the function we are going to have the result because we are using the console to printed, but the the function 
itself is wrong `cause we`re not returning the value of (a*b)  */
//To solve this error we should write inside our function the return statement, and then call it with console.log.
function multiply(a, b) {
  return a * b;
}
console.log(multiply(10, 32));
