let todoJson = `
[
  { "id": 1, "text": "JavaScript 공부하기", "done": false },
  { "id": 2, "text": "운동 30분 하기", "done": true },
  { "id": 3, "text": "설거지 하기", "done": false }
]
`;

const Todo = JSON.parse(todoJson);

// 2) 추가
Todo.push({ id: 4, text: "강의 복습하기", done: false });

// 3) id === 3 완료 처리
Todo.forEach(todo => {
  if (todo.id == 3) {
    todo.done = true;
  }
});

// 4) 완료된 항목 제거
const remaining = Todo.filter(todo => !todo.done);

// 5) 문자열 변환
const messages = remaining.map(todo => `해야 할 일: ${todo.text}`);

console.log(messages);

// 6) 다시 JSON 문자열로
const resultJson = JSON.stringify(remaining);

console.log(resultJson);