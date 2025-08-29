// Bài 7: Promise.race
function simulateTask(time: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Task done in " + time + "ms"), time);
  });
}

Promise.race([
  simulateTask(1000),
  simulateTask(2000),
  simulateTask(1500)
]).then(result => console.log("B7:", result));
