//Q1
// [변경 전]
// const sayHello = function() {
//   return "안녕하세요!";
// };

// [변경 후]
// const sayHello = () => "안녕하세요!";

//Q2
// [변경 전]
// const double = function(x) {
//   return x * 2;
// };

// [변경 후]
//const double = (x) => x*2;

//Q3
// [변경 전]
// const add = function(a, b) {
//   return a + b;
// };
// [변경 후]
// const add = (a,b) => a+b;

//Q4
// const fruits = ["사과", "바나나", "오렌지"];

// [변경 전]
// const lengths = fruits.map(function(fruit) {
//   return fruit.length;
// });

// [변경 후]
// const lengths = fruits.map(fruit => fruit.length);

//Q5
// const ages = [15, 25, 30, 19];

// [변경 전]
// const adults = ages.filter(function(age) {
//   return age >= 20;
// });

// [변경 후]
// const adults = ages.filter(ages => ages>=20);

//Q6

// const double = (num) => num*2;
// console.log(double(3));

//Q7

// const getLength = (Str) => Str.length;
// console.log(getLength("I like Coffee"));

//Q8
// const getTotalQuantity = gTQ => gTQ.reduce((acc, cur) => acc + cur, 0);

// console.log(getTotalQuantity([3, 1, 5, 2])); // 11

//Q9
// const getOdds = odd => odd.filter((num) => num % 2 == 1);
// console.log(getOdds([1,2,3,4,5]));


//Q10
const getNames = names => names.map(user => user.name);

// 테스트
const names = [
  { name: "철수", age: 20 },
  { name: "영희", age: 25 },
  { name: "민수", age: 30 }
];

console.log(getNames(names)); // ["철수", "영희", "민수"]