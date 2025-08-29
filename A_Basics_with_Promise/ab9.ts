// Bài 9: Promise đọc mảng và lọc số chẵn
const arrayPromise = new Promise<number[]>((resolve) => {
  setTimeout(() => resolve([1,2,3,4,5,6,7,8]), 1000);
});

arrayPromise.then(arr => {
  const evens = arr.filter(n => n % 2 === 0);
  console.log("B9:", evens);
});
