function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retry(fn, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      const backoff = 1000 * Math.pow(2, attempt);

      const jitter = Math.random() * 500;

      const delay = backoff + jitter;

      console.log('retry after', delay);

      await sleep(delay);
    }
  }
}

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

const result = await retry(() => fetchUser(100), 3);
