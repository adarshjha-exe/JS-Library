function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

await sleep(1000);

function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) {
        console.log('Failed user:', id);
        reject('API Error');
      } else {
        console.log('Fetched user:', id);
        resolve(id);
      }
    }, 1000);
  });
}

async function retry(fn, retries) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      console.log('failed attempt', attempt);

      await sleep(5000);
    }
  }

  throw new Error('Failed');
}

retry(() => fetchUser(10), 5);
