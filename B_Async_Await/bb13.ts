function failTask(): Promise<string> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Something went wrong")), 1000);
  });
}

async function runFailTask() {
  try {
    // Đây sẽ bị reject sau 1 giây
    const result = await failTask();
    console.log(result);
  } catch (error) {
    // try/catch bắt lỗi Promise reject
    console.error("B13: Caught error:", error);
  }
}

runFailTask();
