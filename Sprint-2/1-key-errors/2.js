/*ANSWER: We are getting an error because we haven`t assign a  value to num and we are defining the function with 3 
 but we should use it to call the function*/
// =============> write the error message here
/*Uncaught SyntaxError: Unexpected number
>     return num * num;
    return num * num;
    ^^^^^^

Uncaught SyntaxError: Illegal return statement
> }
*/
/*This error is saying that we have write a number in the function definition and we need a name. 
 The second one is because of the first error that don`t recognize clearly the return inside the function. */
function square(num) {
  return num * num;
}
console.log(square(3));
