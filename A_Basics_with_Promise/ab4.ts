// Bài 4: Promise trả về số random
const randomPromise = new Promise<number>((resolve, reject) => {
  const num = Math.random();
  num > 0.2 ? resolve(num) : reject("Random number too small");
});

randomPromise
  .then(n => console.log("B4: Random =", n))
  .catch(err => console.log("B4: Error =", err));
