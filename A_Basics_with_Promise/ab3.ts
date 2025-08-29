// Bài 3: Function reject với lỗi sau 1 giây
function throwError(): Promise<never> {
  return new Promise((_, reject) => {
    setTimeout(() => reject("Something went wrong"), 1000);
  });
}

throwError().catch(err => console.log("B3:", err));
