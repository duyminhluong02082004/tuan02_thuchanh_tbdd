// Bài 1: Promise trả về "Hello Async" sau 2 giây

// Hàm trả về một Promise<string>
function helloAsync(delayMs: number = 2000): Promise<string> {
  // new Promise nhận vào một "executor" với 2 tham số: resolve và reject
  return new Promise((resolve) => {
    // Đặt hẹn giờ; sau delayMs mili-giây sẽ gọi resolve
    setTimeout(() => {
      resolve("Hello Async");
    }, delayMs);
  });
}

// Gọi hàm và xử lý kết quả bằng .then()
helloAsync().then((msg) => {
  console.log("B1:", msg);
});
