//1-write aprogrm that allow to user enter number then print it//
var UserNumber= +window.prompt(" write your number");
console.log(UserNumber);
//end//

//2-print yesif that number can divide by3 and 4 otherwise print no//
var num = +window.prompt('enter your number');
if (num%3==0 && num%4==0){
    console.log("yes");
}
    else{
        console.log("no");
        
    }
//end//

//3insert 2 integers then print the max//
var num1 = + window.prompt(" enter number1");
var num2 = + window.prompt(" enter number2");
if ( num1>num2){
    console.log(num1);
}
else{
    console.log(num2)
}
//end//

//4- negative or positive//
var num = Number(window.prompt("enter your number"));
if( num <0 ){
    console.log("negative");
}
else{
    console.log(" positive")
}
//end//
//5- take 3 integer from user then print max element and min element//
var num1 = Number( window.prompt("enter first number"));
var num2 = Number( window.prompt("enter second number"));
var num3 = Number( window.prompt("enter third number"));
if( num1>num2 && num1>num3){
    console.log( "max element = " + num1);
}
    else if( num2>num1 && num2>num3){
    console.log("max element = " + num2);
    }
    else if(num3>num1 && num3>num2){
    console.log("max element = " + num3);
    }
if( num1<num2 && num1<num3){
    console.log( "min element = " + num1);
}
    else if( num2<num1 && num2<num3){
    console.log("min element = " + num2);
    }
    else if(num3<num1 && num3<num2){
    console.log("min element = " + num3);
    }

    // end //
    

// 6- even or odd //
var num = prompt(" enter your number");
if( num %2 ==0){
    console.log("even");
}
else{
    console.log("odd");
    
}

// end// 

// 7-  a, e , i ,o ,u //
var x = prompt(" enter letter");
if (x== "o"|| x=="a" ||x=="e" || x=="i" || x=="u"){
    console.log("vowel");
}
else if(x== "O"|| x=="A" ||x=="E" || x=="I" || x=="U"){
    console.log("vowel");
}
else{
    console.log("consonant");
    
}
//END//

//8- PRINT ALL NUMBER BETWEEN 1 TO THATS NUMBER //
for(  var x= 1   ;  x<= 5       ;   x+=1      ){
    console.log(x);
}
// end//


//9-  print multi plication table up to 12 //
for(  var x= 5   ;  x<= 60       ;   x+=5      ){
    console.log(x);
}
//end//


//10- print all even number 1 to 15 //
var y = prompt("enter your number")
for(  var x= 2   ;  x< y       ;   x+=2      ){
    console.log(x);
}
//end//


//11- take two integer then print the power//
var num1 = prompt("enter first number");
var num2 = prompt("entersecond number");
var num3 = num1**num2;
console.log(num3);
//end//

// 12- ENTER MARKS OF FINE SUBJECT AND CALCULATE TOTAL , AVERAGE , PERCENTAGE//
var subject1 = Number (prompt("enter mark of subject1"));
var subject2 = Number (prompt("enter mark of subject2"));
var subject3 = Number (prompt("enter mark of subject3"));
var subject4 = Number (prompt("enter mark of subject4"));
var subject5 = Number(prompt("enter mark of subject5"));
var total = subject1 + subject2 + subject3 + subject4 + subject5
var average = total /5
var percentage = ( total /500) * 100
console.log(total);
console.log( average);
console.log( percentage);
//end//

//13- input month number and print number of days in that month//
var months = +prompt(" enter number of month");
var days = months*31
console.log(days);
//end//

//15 total number of days in month//
var month = +window.prompt("Enter the month number");
var days;
switch (month) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    days = 31;
    console.log("Days in Month:" + days);
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    days = 30;
    console.log("Days in Month:" + days);
    break;
  case 2:
    days = 29;
    console.log("Days in Month:" + days);
    break;
  default:
    alert("Not a Valid Month Number");
    break;
}
// //end//

// //16-  an alphabet is vowel or consonant

var alphabet = window.prompt(
  "Enter one Alphabet to check if it's vowel or consonant"
);
switch (alphabet) {
  case "a":
  case "A":
  case "e":
  case "E":
  case "i":
  case "I":
  case "o":
  case "O":
  case "u":
  case "U":
    console.log("vowel");
    break;
  case "b":
  case "B":
  case "c":
  case "C":
  case "d":
  case "D":
  case "f":
  case "F":
  case "g":
  case "G":
  case "h":
  case "H":
  case "j":
  case "J":
  case "k":
  case "K":
  case "l":
  case "L":
  case "m":
  case "M":
  case "n":
  case "N":
  case "p":
  case "P":
  case "q":
  case "Q":
  case "r":
  case "R":
  case "s":
  case "S":
  case "t":
  case "T":
  case "v":
  case "V":
  case "w":
  case "W":
  case "x":
  case "X":
  case "y":
  case "Y":
  case "z":
  case "Z":
    console.log("consonant");
    break;
  default:
    alert("Not a Valid Alphabet");
    break;
}
// //end//

// // 17-  find maximum between two numbers

var num1 = +window.prompt("Enter the first Number");
var num2 = +window.prompt("Enter the second Number");
switch (true) {
  case num1 > num2:
    console.log(num1);
    break;
  case num2 > num1:
    console.log(num2);
    break;
  case num1 === num2:
    console.log("equal numbers");
    break;
  default:
    alert("Not a Valid Number");
    break;
}
// //end//

// // 18-  a number is even or odd//

var num = +window.prompt("Enter the Number");
switch (true) {
  case num % 2 === 0:
    console.log("even");
    break;
  case num % 2 !== 0:
    console.log("odd");
    break;
  default:
    alert("Not a Valid Number");
    break;
}
// //end//

// // 19- a number is positive or negative or zero

var num = +window.prompt("Enter the Number");
switch (true) {
  case num < 0:
    console.log("negative");
    break;
  case num > 0:
    console.log("positive");
    break;
  default:
    alert("Not a Valid Number");
    break;
}

// //end//

// 20- create Simple Calculator

var num1 = +prompt("enter the first number");
if (num1 !== num1 || num1 === "") {
  alert("Not a Valid Number");
} else {
  num1 = num1;

  var operation = prompt("enter the operation mark");
  var num2 = +prompt("enter the second number");

  if (num2 !== num2 || num2 === "") {
    alert("Not a Valid Number");
  } else {
    num2 = num2;
    switch (operation) {
      case "+":
        console.log(num1 + num2);
        break;
      case "-":
        console.log(num1 - num2);
        break;
      case "*":
        console.log(num1 * num2);
        break;
      case "/":
        console.log(num1 / num2);
        break;
      default:
        alert("Not a Valid Number");
        break;
    }
  }
}
//end//













