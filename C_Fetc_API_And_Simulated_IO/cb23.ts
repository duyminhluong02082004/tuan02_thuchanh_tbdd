// Lọc ra các todo đã hoàn thành
async function cb23_fetchCompletedTodos() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const todos = await response.json();
    const completedTodos = todos.filter((t: any) => t.completed);
    console.log("CB23:", completedTodos);
  } catch (err) {
    console.error("CB23 Error:", err);
  }
}

cb23_fetchCompletedTodos();

