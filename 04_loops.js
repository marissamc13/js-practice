// 1. Write a JavaScript program that prints the numbers from 1 to 10 using a for loop.
for(var i=1; i<=10; i++){
    console.log(i);
}

// 2. Write a JavaScript program that calculates the sum of all numbers from 1 to a given number using a while loop.
var n=10;
var sum=0;
var i=1;
while (i<=n) {
    sum=sum+i; //sum +=i means same thing
    i++;
}
console.log('summation', sum);

// 3. Write a JavaScript program that prints the even numbers from 1 to 20 using a do-while loop.
var i=1;
do{
    if(i%2===0) {
        console.log(i);
    }
    i++;
} while (i<=20);


// 4. Write a JavaScript program that prints the numbers from 10 to 0 using a for loop.

for (var i =10; i>=0; i--){
    console.log(i);
}

// 5. Write a JavaScript program that prints the alternating numbers from 1 to 10 using a for loop.

var step=2;
for (var i=1; i<=10; i=i+step) {
    console.log(i);
}