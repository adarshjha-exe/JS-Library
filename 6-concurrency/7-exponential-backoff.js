/**
 * Exponential Backoff Retry Strategy
 *
 * Idea: Do not wait the same time between retries.
 * Instead, increase the delay exponentially.
 *
 * Example:
 * - Attempt 1 failed → wait 1 sec
 * - Attempt 2 failed → wait 2 sec
 * - Attempt 3 failed → wait 4 sec
 * - Attempt 4 failed → wait 8 sec
 *
 * Formula: delay = baseDelay * 2^attempt
 */

async function retry(fn, retries = 3) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      const delay = 1000 * Math.pow(2, attempt);

      console.log('waiting', delay);

      await sleep(delay);
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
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

retry(() => fetchUser(10), 4);
