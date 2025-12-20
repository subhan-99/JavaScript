/* ===============================
// JavaScript Loops - Examples
// Author: Subhan Khan
// Purpose: Learn and understand different types of loops in JavaScript
// ===============================


// -------------------------------
// FOR LOOP
// Print a message multiple times
// -------------------------------

// This loop runs from 1 to 5
// It prints "Ai4Fintech" 5 times
for (let count = 1; count <= 5; count++) {
    console.log("Ai4Fintech");
}
console.log("For loop has ended");


// ---------------------------------
// Calculate sum of numbers from 1 to 100
// ---------------------------------

let sum = 0; // Variable to store total sum

// Loop from 1 to 100
for (let i = 1; i <= 100; i++) {
    sum = sum + i; // Add current number to sum
}

console.log("Sum of 1 to 100 =", sum);
console.log("Calculation loop has ended");


// ---------------------------------
// INFINITE LOOP (⚠️ for learning only)
// ---------------------------------

// This loop never ends because condition is always true
// Avoid running this in real projects
/*
for (let i = 1; i >= 0; i++) {
    console.log("i =", i);
}



// -------------------------------
// WHILE LOOP
// -------------------------------

// Print "Apna College" 10 times
let i = 1;

while (i <= 10) {
    console.log("Apna College");
    i++; // Increment i to avoid infinite loop
}


// -------------------------------
// DO-WHILE LOOP
// -------------------------------

// This loop runs at least once even if condition is false
let j = 1;

do {
    console.log("j =", j);
    j++;
} while (j <= 5);


// -------------------------------
// FOR-OF LOOP (Used with strings & arrays)
// -------------------------------

// Loop through each character of a string
let str = "JavaScript";
let size = 0;

for (let val of str) {
    console.log("Character =", val);
    size++; // Count characters
}

console.log("String length =", size);


// -------------------------------
// FOR-IN LOOP (Used with objects)
// -------------------------------

// Object containing student information
let student = {
    name: "Subhan Khan",
    age: 20,
    cgpa: 7.5,
    isPass: true
};

// Loop through object keys
for (let key in student) {
    console.log("Key =", key, "| Value =", student[key]);
}


// -----------------------------------------
// QUESTION: Print all even numbers from 0 to 100
// -----------------------------------------

for (let num = 0; num <= 100; num++) {
    // Check if number is even
    if (num % 2 === 0) {
        console.log("Even number =", num);
    }
}


  // =====================
// Practice Question 2
// Number Guessing Game
// =====================

// Game number (fixed value)
let gameNum = 25;

// Taking user input (always comes as a string)
let userNum = prompt("Guess the game number:");

// Loop runs until user enters the correct number
while (userNum != gameNum) {
    userNum = prompt("You entered the wrong number. Guess again:");
}

// Message when user guesses correctly
console.log("Congratulations! You entered the right number 🎉");


// =====================
// Strings in JavaScript
// =====================

// String = sequence of characters used to represent text
// Example:
// let str = "khan";
// let str2 = "subhan";


// =====================
// Object Example
// =====================

let obj = {
    item: "pen",
    price: 10
};
// let output = 'the cost of ${obj.item} is ${obj.price} rupees';

// ✅ Correct way (use backticks ` `)
let output = `The cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);

// Another normal way using commas
console.log("The cost of", obj.item, "is", obj.price, "rupees");


// =====================
// Template Literals
// =====================

let specialString = `this is a template literal`;
console.log(typeof specialString); // string


// =====================
// Escape Characters
// =====================

// \t gives tab space
let str = "Apna\tCollege";
console.log(str.length);


// =====================
// String Methods
// =====================
// These are built-in functions to manipulate strings

// toUpperCase() → converts string to uppercase
// toLowerCase() → converts string to lowercase
// trim() → removes extra spaces from start & end

let strA = "ApnaCollege";

// Convert to lowercase
strA = strA.toLowerCase();
console.log(strA);

let strB = "      Apna College JS      ";

// Removes extra spaces
console.log(strB.trim());


// =====================
// slice() method
// =====================

let strC = "hello";

// slice(startIndex, endIndex)
console.log(strC.slice(0)); // prints full string


// =====================
// concat() method
// =====================

let str1 = "apna";
let str2 = "college";

// Joining two strings
let res = str1.concat(str2);
console.log(res);


// =====================
// replaceAll() method
// =====================

let strD = "hellololo";

// Replaces all occurrences of "lo" with "p"
console.log(strD.replaceAll("lo", "p"));


// =====================
// charAt() method
// =====================

let strE = "IloveJS";

// Gets character at index 3
console.log(strE.charAt(3)); // v


// =====================
// Username Generator
// =====================

let fullName = prompt("Enter your full name without spaces");

// Username format → @name + length of name
let username = "@" + fullName + fullName.length;

console.log(username);
*/