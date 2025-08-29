// Bài 10: .finally()
function simulateTask(time: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Task done"), time);
  });
}

simulateTask(1000)
  .then(msg => console.log("B10:", msg))
  .catch(err => console.log("B10 Error:", err))
  .finally(() => console.log("B10: Done"));
