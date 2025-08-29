// Gọi API nhiều lần tuần tự
async function cb22_fetchTodoMultiple() {
  const urls = [
    "https://jsonplaceholder.typicode.com/todos/1",
    "https://jsonplaceholder.typicode.com/todos/2",
    "https://jsonplaceholder.typicode.com/todos/3"
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url);
      const data = await res.json();
      console.log("CB22:", data);
    } catch (err) {
      console.error("CB22 Error:", err);
    }
  }
}

cb22_fetchTodoMultiple();
