// var place="palakkad";
//  place="kozhikode";
//  console.log(place)


// if(true)
// {
//     const number=7;
//     console.log(number);
    
// }
// console.log(number);


// const name="sneha";
// const age=24;

// console.log(`my name is ${name} and im ${age} years old`)

// var name="hanna";
// var age=21;

// console.log(`my name is ${name} and im ${age} years old`)

// let name="hanna";
// let age=21;

// console.log(`my name is ${name} and im ${age} years old`)

// let arr=[1,2,3];
// let [first,second,third]= arr;
// console.log(first)
// console.log(second)
// console.log(third)

// let student = {
//     name: "Hanna",
//     age: 21,
//     course: "BSc Computer Science"
// };

// console.log(student.name);
// console.log(student.age);
// console.log(student.course);



// function sum(a,b)
// {
// return a+b;
// }
// let result = sum(10, 20);

// console.log(result);



// var add = (a,b) => a+b
// console.log(add(4,5))


// const check = (num) => num % 2 === 0 
// console.log(check(6));

// const arr=[1,2,3,4,5];
// const double =arr.map((num)=>{return num*2})
// console.log(double)

// const arr=[1,2,3,4,5];
// const odd=arr.filter((num)=>{return num%2==1})
// console.log(odd);

// const names = ["alice", "john", "sneha"];
// const upp=names.map((num)=>{return num.toUpperCase()})
// console.log(upp);
 
// const students = [
//   { id: 1, name: "Alice", marks: 85 },
//   { id: 2, name: "John", marks: 72 },
//   { id: 3, name: "Sneha", marks: 92 }
// ];



// const names=students.map((num)=>{return num.name})
// console.log(names);




// function calculate(a,b,callback){
//     const result = a+b
//     callback(result);
// }
// function display(result){
//     console.log(`${result}`);
// }
// calculate(10,20,display)



// const num=[1,2,3,4,5];
// console.log(...num);


// function add(...numbers) {
//     console.log(numbers);
// }
// add(10, 20, 30);


// var num=[1,2,3,4,5]
// var [first,second, ...remaining]=num

// console.log(remaining);


// const numbers = [10, 20, 30, 40, 50];
// const [first, second, ...remaining] = numbers;
// console.log(first);
// console.log(second);
// console.log(remaining);


// 1
//     const num = [1, 2, 3, 4, 5];

// const copy = [...num];

// console.log(copy);
// console.log(num);


// 2
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const result = [...arr1, ...arr2];

// console.log(result);


// 3
// const num = [1, 2, 3, 4];

// const result = [...num, 5];

// console.log(result);

// 4
// const num = [1, 2, 3, 4];

// const result = [0, ...num];

// console.log(result);


// 5
// const student = {
//     name: "Hanna",
//     age: 21
// };

// const newStudent = {
//     ...student,
//     course: "JavaScript"
// };

// console.log(newStudent);

// 6
// const obj1 = {
//     name: "Hanna",
//     age: 21
// };

// const obj2 = {
//     age: 22,
//     course: "JavaScript"
// };

// const result = {
//     ...obj1,
//     ...obj2
// };

// console.log(result);


// 7

// const num = [10, 20, 30];

// function add(a, b, c) {
//     return a + b + c;
// }


// console.log(add(...num));

// 8
// const str = "HELLO";

// const result = [...str];

// console.log(result);