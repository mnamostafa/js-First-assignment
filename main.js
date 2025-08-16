// Q1: Write a program to check whether a number is positive, negative or zero.
let num1 = prompt("Q1: Enter a number");
num1 = Number(num1);
if (num1 > 0) {
    console.log("Positive");
} else if (num1 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Q2: Write a program to check whether a number is even or odd.
let num2 = prompt("Q2: Enter a number");
num2 = Number(num2);
if (num2 % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// Q3: Write a program to find the largest number among three numbers.
let a = Number(prompt("Q3: Enter first number"));
let b = Number(prompt("Enter second number"));
let c = Number(prompt("Enter third number"));
if (a >= b && a >= c) {
    console.log("Largest is " + a);
} else if (b >= a && b >= c) {
    console.log("Largest is " + b);
} else {
    console.log("Largest is " + c);
}

// Q4: Write a program to check whether a year is leap year or not.
let year = Number(prompt("Q4: Enter a year"));
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log("Leap Year");
} else {
    console.log("Not a Leap Year");
}

// Q5: Write a program to check whether a character is alphabet or not.
let char1 = prompt("Q5: Enter a character");
if ((char1 >= 'a' && char1 <= 'z') || (char1 >= 'A' && char1 <= 'Z')) {
    console.log("Alphabet");
} else {
    console.log("Not an Alphabet");
}

// Q6: Write a program to input any alphabet and check whether it is vowel or consonant.
let char2 = prompt("Q6: Enter an alphabet").toLowerCase();
if ("aeiou".includes(char2)) {
    console.log("Vowel");
} else {
    console.log("Consonant");
}

// Q7: Write a program to input month number and print number of days in that month.
let monthInput = Number(prompt("Q7: Enter month number (1-12)"));
if ([1,3,5,7,8,10,12].includes(monthInput)) {
    console.log("31 days");
} else if ([4,6,9,11].includes(monthInput)) {
    console.log("30 days");
} else if (monthInput === 2) {
    console.log("28 or 29 days");
} else {
    console.log("Invalid month");
}

// Q8: Write a program to count total number of notes in given amount.
let amount = Number(prompt("Q8: Enter amount"));
let notes = [500, 200, 100, 50, 20, 10, 5, 1];
for (let n of notes) {
    let count = Math.floor(amount / n);
    if (count > 0) {
        console.log(n + " : " + count);
        amount %= n;
    }
}

// Q9: Write a program to input angles of a triangle and check whether triangle is valid or not.
let angle1 = Number(prompt("Q9: Enter first angle"));
let angle2 = Number(prompt("Enter second angle"));
let angle3 = Number(prompt("Enter third angle"));
if (angle1 + angle2 + angle3 === 180) {
    console.log("Valid Triangle");
} else {
    console.log("Invalid Triangle");
}

// Q10: Write a program to check whether a character is uppercase or lowercase alphabet.
let char3 = prompt("Q10: Enter a character");
if (char3 >= 'A' && char3 <= 'Z') {
    console.log("Uppercase");
} else if (char3 >= 'a' && char3 <= 'z') {
    console.log("Lowercase");
} else {
    console.log("Not an Alphabet");
}

// Q11 - Write a program to find the largest of three numbers
let numA = 10;
let numB = 25;
let numC = 15;

if (numA >= numB && numA >= numC) {
    console.log("The largest number is: " + numA);
} else if (numB >= numA && numB >= numC) {
    console.log("The largest number is: " + numB);
} else {
    console.log("The largest number is: " + numC);
}

// Q12 - Write a program to check whether a number is positive, negative, or zero
let num = -5;

if (num > 0) {
    console.log("The number is positive");
} else if (num < 0) {
    console.log("The number is negative");
} else {
    console.log("The number is zero");
}

// Q13 - Write a program to check whether a character is an alphabet or not
let ch = "A";

if ((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) {
    console.log("The character is an alphabet");
} else {
    console.log("The character is not an alphabet");
}

// Q14 - Write a program to input month number and print number of days in that month
let monthQ14 = 2;

if (monthQ14 === 1 || monthQ14 === 3 || monthQ14 === 5 || monthQ14 === 7 || monthQ14 === 8 || monthQ14 === 10 || monthQ14 === 12) {
    console.log("31 days");
} else if (monthQ14 === 4 || monthQ14 === 6 || monthQ14 === 9 || monthQ14 === 11) {
    console.log("30 days");
} else if (monthQ14 === 2) {
    console.log("28 or 29 days (February)");
} else {
    console.log("Invalid month number");
}

// Q15 - Write a program to input angles of a triangle and check whether triangle is valid or not
let angle1_q15 = 60;
let angle2_q15 = 60;
let angle3_q15 = 60;

if (angle1_q15 + angle2_q15 + angle3_q15 === 180) {
    console.log("The triangle is valid");
} else {
    console.log("The triangle is not valid");
}
