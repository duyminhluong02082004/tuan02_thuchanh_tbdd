// Bài 6: Promise.all
function simulateTask(time: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Task done in " + time + "ms"), time);
  });
}

Promise.all([
  simulateTask(1000),
  simulateTask(2000),
  simulateTask(1500)
]).then(results => console.log("B6:", results));
