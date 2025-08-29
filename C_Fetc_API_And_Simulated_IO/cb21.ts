// Sử dụng fetch để lấy data từ API
// Node.js >=18 mới có fetch sẵn

async function cb21_fetchTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await response.json();
    console.log("CB21:", data);
  } catch (err) {
    console.error("CB21 Error:", err);
  }
}

cb21_fetchTodo();