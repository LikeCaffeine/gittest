// // Q1
// // 보조 요리사가 남긴 메모: "   Pork,Onion,Carrot   "
// let rawData = "   Pork,Onion,Carrot   ";

// // 1단계: 먼저 trim()으로 양쪽 공백을 없애고 trimmedData 변수에 담으세요.
// let trimmedData = rawData.trim(" ");

// // 2단계: trimmedData에서 "Pork"를 "Beef"로 바꾸고 fixedData 변수에 담으세요.
// let fixedData = trimmedData.replace("Pork","Beef");

// // 3단계: fixedData를 쉼표(,) 기준으로 쪼개서 finalIngredients 변수에 담으세요.
// let finalIngredients = fixedData.split(",");

// // 정답 확인
// console.log(finalIngredients);
// // 예상 결과: ["Beef", "Onion", "Carrot"]

// let result = rawData.trim("").replace("Pork","Beef").split(",");

// //Q2
// const orders = [
//   { id: 1, menu: "김치찌개", price: 8000, table: 5 },
//   { id: 2, menu: "된장찌개", price: 7000, table: 2 },
//   { id: 3, menu: "제육덮밥", price: 9000, table: 5 },
//   { id: 4, menu: "비빔밥", price: 7500, table: 1 }
// ];
// console.table(orders);

// const expensiveMenus = orders.filter(orders => orders.price >= 8000);
// console.table(expensiveMenus);

// const ordersFor5 = orders.filter(orders => orders.table == 5);
// console.table(ordersFor5);

// const menuNamesUppercase = orders.map(orders => orders.menu.toUpperCase());
// console.table(menuNamesUppercase);

// const totalPrice = orders.reduce((sum, order) => sum + order.price, 0);

// console.log(totalPrice);
// if (totalPrice >= 30000) {
//   console.warn("총 주문 금액이 30,000원 이상입니다!");
// }
// console.log("메뉴 (대문자):", menuNamesUppercase);
// console.log("총 주문 금액:", totalPrice);
// console.log("테이블 5 주문:", ordersFor5);
// const cleanedMenus = orders.map(order => order.menu.replace("찌개", ""));

// console.log("찌개 제거 메뉴:", cleanedMenus);

//Q3-1
// [문제]
let vegetable = "   싱싱한_상추   ";

// 1. trim()을 사용해 흙(공백)을 털어내고 cleanVegetable 변수에 담으세요.
let cleanVegetable = vegetable.trim(" ");

// 2. 결과가 "싱싱한_상추"로 나오는지 확인하세요.
console.log(cleanVegetable);

//Q3-2
let order = "Spicy Garlic Chicken";

// 1. replace()를 사용해 "Spicy"를 "Mild"로 바꾸고 newOrder 변수에 담으세요.
let newOrder = order.replace("Spicy", "Mild");

// 2. 결과가 "Mild Garlic Chicken"으로 나오는지 확인하세요.
console.log(newOrder);

//Q3-3
let skewer = "고기-파-고기-양파";

// 1. split()을 사용해 하이픈(-)을 기준으로 쪼개서 ingredientList 변수에 담으세요.
let ingredientList = skewer.split("-")

// 2. 결과가 ["고기", "파", "고기", "양파"] 형태의 배열로 나오는지 확인하세요.
console.log(ingredientList);

//Q4
const cartJson = `
[
  { "name": "무선 마우스", "price": 19900, "qty": 2, "selected": true },
  { "name": "기계식 키보드", "price": 89000, "qty": 1, "selected": false },
  { "name": "모니터", "price": 159000, "qty": 1, "selected": true }
]
`;

// 1) JSON → JS
const cart = JSON.parse(cartJson);

// 2) 선택된 상품만
const selectedItems = cart.filter(item => item.selected);

// 3) 문자열 가공
const items = selectedItems.map(
  item => `${item.name} x ${item.qty}개 = ${item.price * item.qty}원`
);

// 4) 총 금액
const totalPrice = selectedItems.reduce(
  (sum, item) => sum + item.price * item.qty,
  0
);

// 5) 결과 객체
const result = {
  items,
  totalPrice
};

// 6) 문자열로 변환
console.log(JSON.stringify(result));