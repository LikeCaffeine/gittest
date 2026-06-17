//Q1
const player = {
  nickname: "용사1",
  level: 99,
  items: ["전설의검", "방패"]
};

//Q2
const serverMsg = '{"type":"notice", "content":"내일 2시 점검이 있습니다."}';

// [미션] 문자열을 자바스크립트 객체로 변환하세요.
const data = JSON.parse(serverMsg);
console.log(data.content);
// 목표 출력: "내일 2시 점검이 있습니다."

//Q3
const jsonStr = '{"name": "철수", "age": 20, "city": "Seoul"}';

// 1) JSON.parse() 사용해서 JS 객체로 변환
// 2) 변환한 객체의 name 값 출력
const chulsu = JSON.parse(jsonStr);
console.log(chulsu.name);

//Q4
const user = {
  id: 1,
  nickname: "jeff",
  isMember: true
};

// 1) JSON.stringify() 사용
// 2) 결과를 console.log로 출력
const UserJeff = JSON.stringify(user);
console.log(UserJeff);

//Q5
const response = `
{
  "status": "success",
  "data": {
    "user": {
      "name": "영희",
      "age": 25
    }
  }
}
`;

// 1) JSON.parse()
// 2) status 값만 꺼내기
const rpsYoungHee = JSON.parse(response);
console.log(rpsYoungHee.status);

//Q6
const jsonPeople = `
[
  { "name": "철수", "age": 20 },
  { "name": "영희", "age": 22 },
  { "name": "민수", "age": 25 }
]
`;

// 1) parse()
// 2) map() 사용해서 이름만 추출
const PeopleParse = JSON.parse(jsonPeople);
const getNames = PeopleParse => PeopleParse.map(user => user.name);
console.log(getNames(PeopleParse));

//Q7
const jsonPlayers = `
[
  { "name": "A", "age": 23 },
  { "name": "B", "age": 21 },
  { "name": "C", "age": 25 }
]
`;

// 1) JSON.parse()
// 2) filter() 사용
const PParse = JSON.parse(jsonPlayers);
const getPlayers = PParse => PParse.filter((player) => player.age >= 22);
console.log(getPlayers(PParse))