// js-array-tasks
// 1. Declare an array
// Declare an array with 5 elements containing fruits
// console log the 3rd index element
// change the value of the 2nd index element to jambura
// console log the final array

// let fruit = ["apple", "banana", "cherry", "date", "elderberry"];
// console.log(fruit.length)
// console.log(fruit[3]);
// fruit[2]= "jambura";
// console.log(fruit);
// fruit.push("fig");
// console.log(fruit);
// fruit.pop();
// console.log(fruit);
// fruit.shift();
// console.log(fruit);
// fruit.unshift("avocado");
// console.log(fruit);

// let fruit = ["apple", "banana", "cherry", "date", "elderberry"];
// console.log(fruit[3]); // Output: cherry

// fruit[2] = "jambura";
// console.log(fruit); // Output: ["apple", "banana", "jambura", "date", "elderberry"]
// fruit.push("fig");
// console.log(fruit); // Output: ["apple", "banana", "jambura", "date", "elderberry", "fig"]
// fruit.pop();
// console.log(fruit); // Output: ["apple", "banana", "jambura", "date", "elderberry"]
// fruit.shift();
// console.log(fruit); // Output: ["banana", "jambura", "date", "elderberry"]
// fruit.unshift("avocado");
// console.log(fruit); // Output: ["avocado", "banana", "jambura", "date", "elderberry"]

// 2. Add or remove elements
// Declare an array of 3 tourist destinations
// Add a new tourist destination to your tourist array
// Add two more to your array
// Remove the last tourist destination you have added
// // display the final array as output

// let touristDestinations = ["Paris", "New York", "Tokyo"];
// console.log(touristDestinations); // Output: ["Paris", "New York", "Tokyo"]
// touristDestinations.push("london");
// console.log(touristDestinations); // Output: ["Paris", "New York", "Tokyo", "london"]
// touristDestinations.push("dubai", "sydney");
// console.log(touristDestinations); // Output: ["Paris", "New York", "Tokyo", "london", "dubai", "sydney"]
// touristDestinations.pop();
// console.log(touristDestinations); // Output: ["Paris", "New York", "Tokyo", "london", "dubai"]

// 3. Checking Array Membership with ‘includes’
// Instructions:

// Create an array of books containing different book.

// Use the includes method to check if the array contains a javascript book.

// Print a message to the console indicating whether the element is present in the array or not.

// let books = ["The Great Gatsby", "To Kill a Mockingbird", "1984", "JavaScript: The Good Parts", "Moby Dick"];
// console.log(books.includes("JavaScript: The Good Parts")); // Output: true

// 4. Checking if it's an Array
// Instructions:

// Create different variables, each containing either an array or a non-array value.

// Now use isArray to check if each variable is an array.

// Print a message to the console indicating whether each variable is an array or not.

// let var1 = [1, 2, 3];
// let var2 = "Hello, World!";
// let var3 = { name: "Alice", age: 30 };
// let var4 = [true, false, true];
// console.log(Array.isArray(var4));

// 5. Combining Arrays
// Instructions:

// Create two arrays of your choice.
// Use the concat method to combine the two arrays into a new array.
// // Print both the original arrays and the combined array using console.log().

// let array1 = ["red", "green", "blue"];
// let array2 = ["circle", "square", "triangle"];
// let combinedArray = array1.concat(array2);
// console.log(array1);
// console.log(array2);
// console.log(combinedArray);

/***

Free Drinks
    - Burger more than 500tk: free Coke
    - Else Coke: 30tk
*/

// let money = 500;
// let burgerPrice = 400;
// if (burgerPrice > 500) {
//     console.log("You get a free Coke!");
// } else {
//     console.log("Coke costs 30tk.");
// }

/*** 

BMI Calculator and Health Category

Create a JavaScript program that calculates the Body Mass Index (BMI) and assigns a health category based on the BMI value. Use nested if-else statements to determine the health category.

    - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
    - BMI < 18.5, you are underweight.
    - BMI >= 18.5 and BMI <=24.9, you are normal.
    - BMI >=25 and BMI <= 29.9, you are overweight.
    - Otherwise, you are obese.

*/

// let weight = 80;
// let height = 63;
// let heightMiter = height * 0.0254;

// let BMI = weight / (heightMiter * heightMiter)

// if(BMI >= 18.5 && BMI <=24.9){
//     console.log("you are normal")
// }
// else if(BMI < 18.5){
//     console.log("you are underweight")
// }
// else if(BMI >=25 && BMI <= 29.9){
//     console.log("you are overweight")
// }
// else{
//     console.log("you are obese")
// }

// console.log(BMI)

/***

Grade Calculator

Create a simple JavaScript program that takes a student's score as input and returns their corresponding grade based on the following grading scale:

    A: 90-100
    B: 80-89
    C: 70-79
    D: 60-69
//     F: 0-59

// ***/

// let score = 50;

// if(score >= 90 && score <= 100){
//     console.log("your are great : A+")
// }
// else if(score >= 80 && score <= 89){
//     console.log("Your Score : A")
// }
// else if(score >= 70 && score <= 79){
//     console.log("Your Score : B")
// }
// else if(score >= 60 && score <= 69){
//     console.log("Your Score : C")
// }
// else {
//     console.log("Oh You are Fail")
// // }

// if you get more then 80 then inside your friend score.
//     If your friend get more than 80. then go for a lunch.
//     if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time.
//     if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
//     if your friend get less than 40, block your friend
// if you get less than 80 go to home and sleep and act sad

// Note:
// use nested if-else-if-else;

// let myScore = 85;

// let friendScore = 75;

// if (myScore > 80) {
//     if (friendScore > 80) {
//         console.log("Go for a lunch");
//     } else if (friendScore < 80 && friendScore >= 60) {
//         console.log("Good luck next time");
//     } else if (friendScore < 60 && friendScore >= 40) {
//         console.log("Keep your friend's message unseen");
//     } else {
//         console.log("Block your friend");
//     }
// } else {
//     console.log("Go to home and sleep and act sad");
// }
// let myScore = 80;
// let fScore = 1000;
// if(myScore >=80){
//     if (fScore >= 80){
//      console.log("Lunch")
//     } else
//     if(fScore >= 60 && fScore < 80){
//      console.log("good luck next time")
//     }else
//     if(fScore >= 40 && fScore < 60){
//      console.log("friend's message unseen")
//     }
//     else{
//      console.log("block your friend")
//     }
// }
// else{
//     console.log("go to home and sleep and act sad")
// }

// you have two numbers in two variables, called: num1, num2

// now declare a variable called result.
// if num1 is bigger than num2 then result will be double of num1. if not, then the value of the variable result will be the sum of num1 and num2.

// write a simple if-else.

// also, write it using ternary operator.

// // let ;

// let num1 = 50;
// let num2 = 40;
// let result;

// if(num1 > num2){
//     result = num1 * 2;
// } else {
//     result = num1 + num2;
// }
// console.log(result);

// using ternary operator

// let num1 = 30;
// let num2 = 40;
// let result = (num1 > num2) ? (num1 * 2) : (num1 + num2);
// console.log(result);

// let num1 = 30;
// let num2 = 40;
// if(num1 > num2){
//     let result = num1 * 2;
//     console.log(result)
//     else if{
//         let sum = num2 - num1;
//         console.log(sum)
//     }
// }

// let num1 = 40;
// let num2 = 50;

// let result;

// if (num1 > num2) {
//   result = num1 * 2;
// } else {
//   result = num1 + num2;
// }
// console.log(result);

/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/

// let age = 69;
// let isStudent = false;
// let payment = 800;

// if(age < 10){
//     payment = "free"
// }else if(isStudent){
//     payment = payment / 2;
// }else if(age >= 60){
//     payment = payment * 15 / 100;
// }
// console.log("You Pay:", payment)
























// let age = 15;
// let isStudent = false;
// let ticketFare = 800;

// if (age < 10) {
//     ticketFare = "free";
// } else if (isStudent) {
//     ticketFare = ticketFare * 0.5;
// } else if (age >= 60) {
//     ticketFare = ticketFare * 0.85;
// }

// console.log("Ticket fare:", ticketFare);
