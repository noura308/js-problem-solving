//    Question 1: Personalized Greeting
//    var name = prompt("Enter your name:");
// var age = Number(prompt("Enter your age:"));
// var birthYear = new Date().getFullYear() - age;
// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);            


 // Question 2: Currency Converter
//    var egp =  Number(prompt("Enter amount in EGP:"));
// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);
// console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);



// Question 3: Even or Odd Checker
// var num = Number(prompt("Enter a number:"));
// if (num % 2 === 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
//  }


// Question 4: Time of Day Greeting
//  var hour = Number(prompt("Enter a hour:"));
// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// } else {
//   console.log("Invalid hour");
// }


//  Question 5: Average Score Calculator
// var score1 = Number(prompt("Score 1:"));
// var score2 = Number(prompt("Score 2:"));
// var score3 = Number(prompt("Score 3:"));
// var average = (score1 + score2 + score3) / 3;
// var status = "Fail";
// if (average >= 50) {
//   status = "Pass";
// }
// console.log(`Average: ${average.toFixed(2)}, Status: ${status}`);


//  Question 6: Simple Calculator
// var num1 = Number(prompt("First number:"));
// var num2 = Number(prompt("Second number:"));
// var operator = prompt("Operator (+, -, *, /):");
// var result;
// switch (operator) {
//   case "+": result = num1 + num2; break;
//   case "-": result = num1 - num2; break;
//   case "*": result = num1 * num2; break;
//   case "/": result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero"; break;
//   default: result = "Invalid operator";
// }
// console.log(`${num1} ${operator} ${num2} = ${result}`);



//  Question 7: Multiplication Table
// var num = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//   console.log(`${num} x ${i} = ${num * i}`);
// };



 //Question 8: Even Numbers Printer
// var output = "";
// for (var i = 2; i <= 10; i += 2) {
//   output += i;
// }
// console.log(output); 






//  Question 9: Factorial Calculator
// var factorial = 1;
// for (var i = 5; i >= 1; i--) {
//   factorial *= i;
// }
// console.log(factorial); 



 // Question 10: Smallest Integer Finder
// var n = 1;
// while (n * n <= 50) {
//   n++;
// }
//  console.log(n); 



 // Question 11: Value Swapper
// var num1 = Number(prompt("First number:"));
// var num2 = Number(prompt("Second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log(`After Swapping: num1=${num1}, num2=${num2}`);


//  Question 12: Movie Access Checker
// var age = Number(prompt("Enter your age:"));
// var answer = prompt("Do you have a ticket? (yes/no)");
// var hasTicket = Boolean(answer && answer.toLowerCase() === "yes");
// var access = age >= 18 || hasTicket;
// if (access) {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }




//  Question 13: Largest Number Finder
// var a = Number(prompt("a:"));
// var b = Number(prompt("b:"));
// var c = Number(prompt("c:"));
// var largest;
// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }
// console.log("Largest number is: " + largest);




//  Question 14: Salary Calculator
// var hours = Number(prompt("Hours worked:"));
// var rate = Number(prompt("Hourly rate:"));
// var regular, overtime;
// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }
// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${regular + overtime}`);




// Question 15: BMI Calculator
// var weight = Number(prompt("Weight (kg):"));
// var height = Number(prompt("Height (m):"));
// var bmi = weight / (height * height);
// var category;
// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }
// console.log(`BMI: ${bmi.toFixed(2)} - ${category}`);





// Question 16: Shopping Cart Total
// var amount = Number(prompt("Purchase amount:"));
// var tax = amount * 10 / 100;
// var discount = 0;
// if (amount > 100) {
//   discount = amount * 5 / 100;
// }
// var final = amount + tax - discount;
// console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);




// Question 17: ATM Simulator
// var currentBalance = 500;
// var operation = prompt("1: Balance, 2: Withdraw, 3: Deposit");
// var amount;
// switch (operation) {
//   case "1":
//     console.log(`Your balance is: $${currentBalance}`);
//     break;
//   case "2":
//     amount = Number(prompt("Amount to withdraw:"));
//     if (amount > 0 && amount <= currentBalance) {
//       currentBalance -= amount;
//       console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
//     } else {
//       console.log("Invalid amount or insufficient balance");
//     }
//     break;
//   case "3":
//     amount = Number(prompt("Amount to deposit:"));
//     if (amount > 0) {
//       currentBalance += amount;
//       console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
//     } else {
//       console.log("Invalid amount");
//     }
//     break;
//   default:
//     console.log("Invalid operation");
// }

// Question 18: FizzBuzz

// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }


// Question 19: Star Pattern Printer
// var rows = Number(prompt("Number of rows:"));
// for (var i = 1; i <= rows; i++) {
//   var stars = "";
//   for (var j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   console.log(stars);
// }


// Question 20: Sum of Digits
// var num = prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }
// console.log("Sum of digits: " + sum);