// Bài 2: Function trả về số 10 sau 1 giây
function getNumber(): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(10), 1000);
  });
}

getNumber().then(num => console.log("B2:", num));
