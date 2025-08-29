function simulateTask(time: number): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => resolve("Task done"), time);
  });
}

async function runTask() {
  // await đợi simulateTask() chạy xong
  const result = await simulateTask(2000);
  console.log("B12:", result);
}

runTask();
