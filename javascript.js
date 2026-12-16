//  1 to 10
// / for(let i=1;i<=10;i++)
// {
//     console.log(i);
// }

// 10 to 1

// for(let i=10;i>=1;i--)
// {
//     console.log(i);
// }

//   1to 50 even numbers
// for(let i=1;i<=50;i++)
// {
//     if(i%2==0)
//     {
//         console.log(i);
//     }
// }

  //   1to 50 odd numbers
// for(let i=1;i<=50;i++)
//  {
//    if(i%2!==0)
//     {
//         console.log(i);
//     }
//  }

// sum of 1 to 100

// let sum=0;  
// for(let i=1;i<=100;i++)
//     {
//       sum=sum+i;
//     }
// console.log(sum);

// sum of even numbers 1 t0 100
// let sum=0;
// for(let i=1;i<=100;i++)
// {
// if(i%2==0)
// {
// sum=sum+i;
// }
// }

// console.log(sum);

// sum of odd numbers 1 t0 100

//  let sum=0;
//  for(let i=1;i<=100;i++)
//  {
//  if(i%2!==0)
// {
// sum=sum+i;
// }
// }

// console.log(sum);

// multipletable of 7

// let mul=0;
// for(let i=1;i<=10;i++)
// {
//  mul=i*7;   
//  console.log(mul);

// }

// factorial

// let fact =1;
// for(let i=1;i<=6;i++)
// {
//     fact=fact*i;
// }
// console.log(fact);

// function using factorial

// function factorial(n) {
//   if (n <= 1) {
//     return 1;
//   }
//   return n * factorial(n - 1);
// }

// console.log(factorial(6)); 



// let count=0;
// for(let i=1;i<=100;i++)
// {
//     if(i%3==0)
//     {
//         count ++;

//     }
// }

// console.log(count);


// Print the square of numbers from 1 to 20.

// let square=0;
// for(let i=1;i<=20;i++)
// {
//   console.log(i*i);
// }


// Print the cube of numbers from 1 to 10.

// let cube=0;
// for(let i=1;i<=10;i++)
// {
//   cube=i*i*i;
//   console.log(cube);
// }

// Print the first 10 multiples of 4.
// for(let i=1;i<=10;i++)
// {
//   console.log(i*4);
// }

// Find the sum of squares from 1 to 10.
// let square=0,sum=0;
// for(let i=1;i<=10;i++)
// {
//   square=i*i;
//   sum+=square;
  
// }
//   console.log(sum);


// Print the numbers from 1 to 100 that are divisible by both 3
// and 5.
// for(let i=1;i<=100;i++)
// {
//   if(i%3==0 && i%5==0)
//   console.log(i);
// }

// Print all numbers from 1 to 100 that are divisible by 7.
// for(let i=1;i<=100;i++)
// {
//   if(i%7==0)
//   console.log(i);
// }


// let num = 7;
// let count = 0;

// for (let i = 1; i <= num; i++) {
//     if (num % i == 0) {
//         count++;
//     }
// }

// if (count == 2) {
//     console.log(num + " is a Prime Number");
// }
// else {

//     console.log(num + " is not a Prime Number");
// }


// let str = "malayalam";
// let rev = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     rev = rev + str[i];
// }

// if (str == rev) {
//     console.log("it is Palindrome");
// }
// else {
//     console.log("Not Palindrome");
// }

// * 
// * * 
// * * * 
// * * * * 
// * * * 
// * * 
// * 

// for (let i = 1; i <= 4; i++) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += "* ";
//     }

//     console.log(row);
// }

// for (let i = 3; i >= 1; i--) {
//     let row = "";

//     for (let j = 1; j <= i; j++) {
//         row += "* ";
//     }

//     console.log(row);
// }


// Find the given number is odd or even.

// let num = 7;

// if (num % 2 == 0) {
//     console.log("Even Number");
// }
// else {
//     console.log("Odd Number");
// }
  
// Reverse a string without using any build-in methods.
// let str = "hello";
// let rev = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     rev = rev + str[i];
// }

// console.log(rev);

// Find the given number is armstrong or not, without converting it to string [You
// can convert it to string to find the count of digits].

// let num = 153;
// let temp = num;
// let sum = 0;

// let count = num.toString().length;

// while (temp > 0) {
//     let digit = temp % 10;
//     sum = sum + Math.pow(digit, count);
//     temp = Math.floor(temp / 10);
// }

// if (sum == num) {
//     console.log("Armstrong Number");
// }
// else {
//     console.log("Not an Armstrong Number");
// }