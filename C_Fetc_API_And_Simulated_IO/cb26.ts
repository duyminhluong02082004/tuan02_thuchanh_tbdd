// Simulate wait 5 giây
function cb26_wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function cb26_runWait() {
  console.log("CB26: Start waiting...");
  await cb26_wait(5000);
  console.log("CB26: Done waiting");
}

cb26_runWait();
