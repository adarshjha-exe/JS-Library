/**
Temporary failures happen because of:
  - network issue
  - timeout
  - server busy
  - rate limit

Should we immediately fail? No, Try again, This is retry.
 */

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

async function retryWithoutJitter(fn, retries) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      console.log('Attempt failed:', attempt);
    }
  }

  throw new Error('All retries failed');
}

retryWithoutJitter(() => fetchUser(10), 3);
