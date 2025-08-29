async function tripleAfter1Sec(num: number): Promise<number> {
  return new Promise(resolve => setTimeout(() => resolve(num * 3), 1000));
}

async function runSequential() {
  console.log("B15: Bắt đầu...");
  const a = await tripleAfter1Sec(2);
  console.log("Step 1:", a);

  const b = await tripleAfter1Sec(a);
  console.log("Step 2:", b);

  const c = await tripleAfter1Sec(b);
  console.log("Step 3:", c);
}

runSequential();
