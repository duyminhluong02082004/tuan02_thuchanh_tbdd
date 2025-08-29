function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function tripleAfter1Sec(num: number): Promise<number> {
  await delay(1000); // chờ 1 giây
  return num * 3;
}

tripleAfter1Sec(5).then(result => console.log("B14:", result));
