// Simulate download file trong 3 giây
function cb25_downloadFile(): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => resolve("Download complete"), 3000);
  });
}

async function cb25_runDownload() {
  const msg = await cb25_downloadFile();
  console.log("CB25:", msg);
}

cb25_runDownload();

