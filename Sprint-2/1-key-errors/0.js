/* ANSWER: 
Before running the code i think that it might be an error because in line 10 we are trying to declare again
 str with let, and we are in the same scope */

/* After running the code it identify  one error, Identifier 'str' has already been declared.
To solve this problem we should just assign the new value to str wthout declare it again. */
function capitalise(str) {
  str = `${str[0].toUpperCase()}${str.slice(1)}`;
  return str;
}
