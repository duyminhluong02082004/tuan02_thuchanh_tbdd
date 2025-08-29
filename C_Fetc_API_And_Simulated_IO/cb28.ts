// Batch process 5 async tasks song song
function cb28_asyncTask(id: number): Promise<string> {
  return new Promise(resolve => setTimeout(() => resolve(`Task ${id} done`), 1000));
}

async function cb28_batchProcess() {
  const tasks = [1,2,3,4,5].map(id => cb28_asyncTask(id));
  const results = await Promise.all(tasks);
  console.log("CB28:", results);
}

cb28_batchProcess();
