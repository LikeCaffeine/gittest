const logText = `
{"level": "info", "message": "Server started", "endpoint": "/health"}
{"level": "error", "message": "DB connection failed", "endpoint": "/login"}
{"level": "info", "message": "User logged in", "endpoint": "/login"}
{"level": "error", "message": "Unknown token", "endpoint": "/profile"}
`.trim();

// 1) 줄 단위로 분리
const lines = logText.split("\n");

// 2) JSON.parse
const logs = lines.map(line => JSON.parse(line));

// 3) 에러 로그만
const errorLogs = logs.filter(log => log.level === "error");

// 4) 에러 메시지 배열
const errorMessages = errorLogs.map(log => log.message);

console.log(errorMessages);

// 5) endpoint별 호출 횟수
const endpointCount = logs.reduce((acc, log) => {
  acc[log.endpoint] = (acc[log.endpoint] || 0) + 1;
  return acc;
}, {});

// 6) 보기 좋게 출력
console.log(JSON.stringify(endpointCount, null, 2));ss