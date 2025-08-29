// Bài 8: Promise chain
Promise.resolve(2)
  .then(n => n * n)       // square
  .then(n => n * 2)       // double
  .then(n => n + 5)       // add 5
  .then(result => console.log("B8:", result));
