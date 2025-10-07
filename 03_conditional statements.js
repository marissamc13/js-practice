// 1. Write a program that checks if a given number, `num`, is positive, negative, or zero.
var num = 23;
if (num >0){
  console.log(num, 'is positive');
}
else if (num <0) {
  console.log (num, 'is negative');
}
else {
  console.log (num, 'is zero');
}

// 2. Write a program that checks if a given number, `num`, is even or odd.
var num = 91;
if (num%2===0){
  console.log(num, 'is even');
} else {
  console.log(num, 'is odd');
}

// 3. Write a program that determines if a given year, `year`, is a leap year and
// has 366 days, or a common year and has 365 days.
/*
We use an if statement to check if the year is a leap year based on the following conditions:
  - If the year is divisible by 4 (year % 4 === 0).
  - But not divisible by 100 (year % 100 !== 0).
  - Or it is divisible by 400 (year % 400 === 0).
If any of these conditions are true, the year is considered a leap year and has 366 days. Otherwise, it is a common year and has 365 days.
*/

var year = 2024;
var days = 365;
if ((year%4===0 && year %100 !==0) || year%400 ===0){
days = 366;
isLeapYear = true;
} else {
  days = 365
  isLeapYear = false;
}
 console.log ('number of days in', year, 'is' , days, 'and it is', +isLeapYear ? 'leap year' : 'not a leap year')


// 4. Develop a program that determines the price of a movie ticket based on a person's age. If the person is under 12 or over 65, the ticket price is $7; otherwise, it's $12.
var age = 37;
var ticketPrice;
if (age <=12 || age >65) {
  ticketPrice = 7;
 } else {
  ticketPrice = 12;
 }

 console.log(ticketPrice);

// 5. Write a program that categorizes a person's age into different groups: child (0-12 years), teenager (13-19 years), adult (20-64 years), and senior (65+ years).
var age = 23;
var ageGroup;
if (age >=0 && age <=12) {
  ageGroup= 'child'
}else if (age >=13 && age <=19) {
  ageGroup= 'teenager'
}else if (age >=20 && age <=64) {
  ageGroup= 'adult'
}else {
  ageGroup = 'senior'
}
console.log( 'age group is', ageGroup)