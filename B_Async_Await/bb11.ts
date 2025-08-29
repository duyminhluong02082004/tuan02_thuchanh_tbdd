// Hàm delay sử dụng Promise (giúp chờ 1 khoảng thời gian)
function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// async function tự động trả về Promise
async function sayHelloAsync() {
  // await: dừng code tại đây 2 giây, đợi Promise từ delay() hoàn thành
  await delay(2000);
  return "B11: Hello Async (with async/await)";
}

// Gọi hàm async
sayHelloAsync().then(console.log);
