// Async/await + Promise.allSettled xử lý success/failure
async function cb30_fetchTodo(id: number): Promise<any> {
  const url = `https://jsonplaceholder.typicode.com/todos/${id}`;
  if (id === 2) throw new Error("Simulated error"); // test fail
  const res = await fetch(url);
  return await res.json();
}

async function cb30_runAllSettled() {
  const tasks = [1,2,3].map(id => cb30_fetchTodo(id));
  const results = await Promise.allSettled(tasks);
  results.forEach((r, i) => {
    if (r.status === "fulfilled") console.log(`Task ${i+1} success:`, r.value);
    else console.log(`Task ${i+1} failed:`, r.reason);
  });
}

cb30_runAllSettled();
