const students = ["Musa","Talha","Ali","Ahmed","Hassan"];
// for(let i=0;i<students.length;i++){
//     console.log(students[i]);
// }

// function print(n){
//     console.log(n)
// }
// print("Musa");
// students.forEach(print);

// students.forEach((val)=>console.log(val))

// students.map((val)=>console.log(val));

const numbers=[1,2,3,4,5,6,7];

// function double(n){
//     return n*2;
// }


// let newArr=[];
// numbers.forEach((num)=>newArr.push(num*2));
// console.log(newArr);

// let newArr=numbers.forEach(double);


// let newArr=numbers.map(double);
// console.log(newArr);

// let ans=numbers.find(num=> num===4);

// let ans=numbers.find(num=> num===2*2);

// let ans=numbers.find(num=> num===40);

// let ans=numbers.findIndex(num=> num===4);

//.includes

// const newArr=numbers.filter(num=>num%2===0)

// console.log(newArr);

// console.log(ans);

// let newArr=numbers.slice(1,5);
// let newArr=numbers.slice();

// let newArr=numbers.slice(2);
// let newArr=numbers.slice(6);

let newArr=numbers.splice(1,4)

console.log(newArr);
console.log(numbers);