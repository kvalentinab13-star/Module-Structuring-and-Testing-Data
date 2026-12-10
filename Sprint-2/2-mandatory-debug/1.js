/* ANSWER: 
I think that if we run the code we`re going to print the result of the sum of (10 + 32), but, the function itself is not correct
because the return statement by his own, ends the function inmediately, and a return with not value
gives back undefined.
*/
// To correct this  we can write the return statement again and then call with console.log the function sum(a,b).
function sum(a, b) {
  return a + b;
}
console.log(sum(10, 32));
