console.log("Hello, World!");
console.log("Welcome to JavaScript Programming!");
let name = "Carlo";
let age = 23;
let favLanguage = "HTML";

console.log("My name is " + name + ".");
console.log("I am " + age + " years old.");
console.log("My favorite programming language is " + favLanguage + ".");

let num1 = 48;
let num2 = 27;

console.log("Sum: " + (num1 + num2));
console.log("Difference: " + (num1 - num2));
console.log("Product: " + (num1 * num2));
console.log("Quotient: " + (num1 / num2));

let number = 3;
if (number % 2 === 0) {
    console.log("The number is Even");
} else {
    console.log("The number is Odd");
}

let voterAge = 23;
if (voterAge >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

let score = 91;

if (score >= 90 && score <= 100) {
    console.log("Excellent");
} else if (score >= 80) {
    console.log("Very Good");
} else if (score >= 70) {
    console.log("Good");
} else if (score >= 60) {
    console.log("Fair");
} else {
    console.log("Failed");
}

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let inputNum = 7;
for (let i = 1; i <= 10; i++) {
    console.log(inputNum + " x " + i + " = " + (inputNum * i));
}

let totalSum = 19;
for (let i = 1; i <= 100; i++) {
    totalSum += i;
}
console.log("The sum is " + totalSum);

function greetUser(name) {
    console.log("Hello " + name + "! Welcome to JavaScript.");
}

greetUser("Carlo");

function calculateArea(length, width) {
    return length * width;
}

console.log("Area: " + calculateArea(10, 5));

function findLargest(a, b, c) {
    return Math.max(a, b, c);
}

console.log("Largest number is " + findLargest(17, 9, 7));

const sports = ["Volleyball", "Basketball", "Football", "Swimming", "Golf"];
for (let i = 0; i < sports.length; i++) {
    console.log(sports[i]);
}

const numbers = [11, 73, 10, 107, 82];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}
console.log("Largest number: " + max);

const original = [1, 2, 3, 4, 5];
const reversed = original.slice().reverse(); 
console.log("Reversed: ", reversed);

function isPalindrome(word) {
    let reversedWord = word.split("").reverse().join("");
    if (word === reversedWord) {
        console.log("Palindrome");
    } else {
        console.log("Not a Palindrome");
    }
}

isPalindrome("racecar");

let randomNumber = Math.floor(Math.random() * 10) + 1;
let userGuess = parseInt(prompt("Guess a number between 1 and 10:"));

if (userGuess === randomNumber) {
    console.log("Correct!");
} else {
    console.log("Try Again. The number was " + randomNumber);
}
