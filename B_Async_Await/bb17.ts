function tripleAfter1Sec(num: number): Promise<number> {
  return new Promise(resolve => setTimeout(() => resolve(num * 3), 1000));
}

async function runForAwait() {
  const promises = [1, 2, 3].map(n => tripleAfter1Sec(n));

  console.log("B17: Using for-await-of");
  for await (const result of promises) {
    console.log(result);
  }
}

runForAwait();
