async function tripleAfter1Sec(num: number): Promise<number> {
  return new Promise(resolve => setTimeout(() => resolve(num * 3), 1000));
}

async function runParallel() {
  console.log("B16: Running in parallel...");

  // chạy cùng lúc 3 hàm async
  const results = await Promise.all([
    tripleAfter1Sec(2),
    tripleAfter1Sec(3),
    tripleAfter1Sec(4)
  ]);

  console.log("Results:", results);
}

runParallel();
