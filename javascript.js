/******************************************************************************
TASK 1

Your first task is to connect this JavaScript file to the index.html file
using one of the methods shown in the first lecture.

<-- Find the index.html file in the file explorer and connect it to this file,
javascript.js
******************************************************************************/

// Solve this task in index.html (Done, link created :<script src="./javascript.js"></script> )

/******************************************************************************
TASK 2

In the previous lesson, we learned how to create variables that can hold
different types of values. Create some variables with the following data types:
- String (text)
- Number
- Boolean (true/false)
- Array (list)

You can choose the content of the variables yourself. Try to use both let and
const when defining the variables.
******************************************************************************/

// Write the code for task 2 here :

// String
let name = 'John';

// Number
const age = 25;

// Boolean
let isStudent = true;

// Array
const hobbies = ['football', 'music', 'coding'];

/******************************************************************************
TASK 3
 
Try out some of the operators we covered in the previous lecture:
- Mathematical operators: +, -, /, *
- Shortened operators: ++, --, +=, -=

Write some examples where you test these operators.
******************************************************************************/

// Write the code for task 3 here:

let a = 10;
let b = 5;

// Math operators
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2

// Short operators
a++; // 11
b--; // 4
a += 5; // 16
b -= 2; // 2

console.log(a);
console.log(b);

//let a = 10;
//let b = 5;

// insted of a++
//a = a + 1; // 10 + 1 = 11

// insted of b--
//b = b - 1; // 5 - 1 = 4

// insted of a += 5
//a = a + 5; // 11 + 5 = 16

// insted of b -= 2
//b = b - 2; // 4 - 2 = 2

//console.log(a); // 16
//console.log(b); // 2
/******************************************************************************
TASK 4

Write an IF/ELSE condition that checks the following:
1. That userName is not empty ("").
2. That userAge is 18 or older.
3. That userIsBlocked is false.

(TIP: Use && (logical AND) to check all three conditions in one IF statement.)

- If all of these conditions are met, set the variable
userIsLoggedIn to true and goToPage to "/home". Then print a
welcome message using console.log.

- If any of the conditions are NOT met, print an error message
using console.log.

Try changing the values of the variables to make sure your IF/ELSE statement
handles all cases correctly.
******************************************************************************/
{
	let userName = 'Dorian';
	let userAge = 18;
	let userIsLoggedIn = false;
	let userIsBlocked = false;
	let goToPage = '';
}
// Write the code for task 4 here
// This is where we define our variables and create an IF/ELSE statement to check
// if a user can log in. We'll use logical AND (&&) to check all three conditions.
let userName = 'Dorian'; // User's name
let userAge = 35; // User's age
let userIsLoggedIn = false; // Flag to indicate if the user is logged in
let userIsBlocked = false; // Flag to indicate if the user is blocked
let goToPage = '/home'; // Page to navigate to after login

// This IF/ELSE statement checks three conditions:
// 1. userName is not empty ("").
// 2. userAge is 18 or older.
// 3. userIsBlocked is false.
if (userName !== '' && userAge >= 18 && !userIsBlocked) {
	// !== not equal, and don’t try to convert anything”
	// If all conditions are met, set userIsLoggedIn to true and goToPage to "/home".
	userIsLoggedIn = true;
	goToPage = '/home';

	// Print a welcome message using console.log.
	console.log('Welcome ' + userName + '! You are logged in.');
} else {
	// If any condition is NOT met, print an error message using console.log.
	console.log('Error: You cannot log in.');
}

/******************************************************************************
TASK 5

Create a variable called userTitle and set its value to:
- "Mr." if userMale is true, or
- "Mrs." if userMale is false.

Use a ternary conditional for this:

const variable = condition ? "if true" : "if false";

Try changing userMale to both true and false and use console.log to check
that your condition works correctly.
******************************************************************************/

//const userMale = false;

// Write the code for task 5 here

// True = Male False = Female

const userMale = false;

const userTitle = userMale ? 'Mr.' : 'Mrs.';

console.log(userTitle);
