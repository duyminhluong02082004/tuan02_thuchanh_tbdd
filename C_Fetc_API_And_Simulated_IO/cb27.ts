// Fetch với retry nếu API fail
async function cb27_fetchWithRetry(url: string, retries: number): Promise<any> {
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      console.warn(`Retry ${i}: ${err}`);
      if (i === retries) throw err;
    }
  }
}

cb27_fetchWithRetry("https://jsonplaceholder.typicode.com/todos/1", 3)
  .then(data => console.log("CB27:", data))
  .catch(err => console.error("CB27 Failed:", err));
