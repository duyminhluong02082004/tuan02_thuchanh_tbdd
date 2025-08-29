interface User {
  id: number;
  name: string;
}

async function fetchUser(id: number): Promise<User> {
  return new Promise(resolve =>
    setTimeout(() => resolve({ id, name: `User${id}` }), 3000) //故 ý để lâu 3 giây
  );
}

// Tạo hàm timeout
function timeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Timeout!")), ms);
    promise.then(
      val => {
        clearTimeout(timer);
        resolve(val);
      },
      err => reject(err)
    );
  });
}

async function run() {
  try {
    const user = await timeout(fetchUser(1), 2000); // Giới hạn 2 giây
    console.log("B20:", user);
  } catch (err) {
    console.error("B20 Error:", err);
  }
}

run();
