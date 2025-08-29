// Queue process 5 async tasks tuần tự
function cb29_asyncTask(id: number): Promise<string> {
  return new Promise(resolve => setTimeout(() => resolve(`Task ${id} done`), 1000));
}

async function cb29_queueProcess() {
  const ids = [1,2,3,4,5];
  for (const id of ids) {
    const result = await cb29_asyncTask(id);
    console.log("CB29:", result);
  }
}

cb29_queueProcess();
