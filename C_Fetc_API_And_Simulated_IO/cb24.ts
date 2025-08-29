// POST dữ liệu lên test API
async function cb24_postData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "foo", body: "bar", userId: 1 })
    });
    const data = await response.json();
    console.log("CB24:", data);
  } catch (err) {
    console.error("CB24 Error:", err);
  }
}

cb24_postData();

