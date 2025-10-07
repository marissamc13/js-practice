// 1. Write a JavaScript expression to calculate the sum of two numbers, `num1` and `num2`.
var num1 = 5;
var num2 = 8;
var sum = num1 + num2;
console.log (sum);


// 2. Write a program to calculate the area of a rectangle given its length and width.
var length = 5;
var width = 10;
var area = length*width;
console.log (area);

// 3. Write a program to calculate the remainder when a given number, `dividend`, is divided by another number, `divisor`.
var dividend = 15;
var divisor = 4;
var remainder = dividend%divisor;
console.log (remainder);

// 4. Write a program to increment a variable, `count`, by 1.
var count=3;
count=count+1;
console.log (count);

// 5. Write a program to concatenate two strings, `str1` and `str2`, using the concatenation operator (+).
var str1='hello';
var str2=' world';
var concatStr= str1+str2;
console.log(concatStr);

// 6. Write a program to negate a boolean value, `isTrue`.
var isTrue = true;
var isFalse = !isTrue;
console.log(isFalse);

// 7. Write a program to check if a given number, `num`, is between 10 and 20 (inclusive).
var num = 21;
var isBetween = num >= 10 && num <=20;
console.log(isBetween);

// 8. Write a program to check if a person is eligible for a discount based on the age (`age`) and membership status (`isMember`). The discount is applicable if the person is at least 60 years old or is a member.
var age = 55;
var isMember = true;
var isEligible= age >=60 || isMember;
console.log(isEligible);

// 9. Write a program to check if a given number, `num`, is not equal to 0.
var num = 10;
var isNotZero = num !==0;
console.log (isNotZero);

// 10. Write a program to check if a student is eligible for a scholarship based on their grade (`grade`) and attendance (`attendance`). The student is eligible if their grade is at least 90 or their attendance is at least 95%.
var grade = 89;
var attendance = 94;
var IsEligibleScholar = grade >=90 || attendance >=95;
console.log(IsEligibleScholar);

// 11. Write a program to check if a given string, `str`, is either "apple" or "banana".
var str = 'apple';
var isFruit = str === 'apple' || str === 'banana';
console.log(isFruit);

// 12. Write a program to check if a given number, `num`, is both positive and even.
var num = 15;
var isPosEven = num >0 && num%2===0;
console.log(isPosEven);

// 13. Write a program to check if a person is eligible to vote based on their age (`age`) and citizenship (`isCitizen`). The person is eligible if they are at least 18 years old and a citizen.
var age = 21;
var isCitizen = true;
var canVote = age >=18 && isCitizen;
console.log(canVote);


// 14. Write a program to check if a given number `num` is out of range of 0 and 100, is either less than 0 or greater than 100.
var num = 89;
var isOutOfRange = num <0 || num >100;
console.log(isOutOfRange);

// 15. Write a program to swap 2 numbers
var num1 = 87;
var num2 = 89;
console.log('before swapping num1 is '+num1+ ' num2 is ' +num2);

var temp = num1;
num1=num2;
num2=temp;
console.log('after swapping, num1 is ' +num1+' num2 is ' +num2);
