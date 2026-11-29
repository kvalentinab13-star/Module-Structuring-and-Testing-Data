//ANSWER: I think that because we declare before the function a variable num with const, is going
//to return always the last number of num 103.
// =============> write the output here
/*> const num = 103;
undefined
> 
> function getLastDigit() {
|   return num.toString().slice(-1);
| }
undefined
> 
> console.log(`The last digit of 42 is ${getLastDigit(42)}`);
The last digit of 42 is 3
undefined
> console.log(`The last digit of 105 is ${getLastDigit(105)}`);
The last digit of 105 is 3
*/
// =============> write your explanation here
/*ANSWER: The output is like that cause we`re declaring num with const in the global scope so we`re getting always the last number of 103. 
To solve this we should put num as a parameter of the function getLastDigit. */
function getLastDigit(num) {
  return num.toString().slice(-1);
}
console.log(`The last digit of 42 is ${getLastDigit(42)}`);
console.log(`The last digit of 105 is ${getLastDigit(105)}`);
console.log(`The last digit of 806 is ${getLastDigit(806)}`);
