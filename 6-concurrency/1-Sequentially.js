function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Fetched user:', id);
      resolve(id);
    }, 1000);
  });
}

async function main() {
  const users = [1, 2, 3, 4, 5];

  // Await inside a loop runs async operations sequentially because every iteration waits for the previous promise to settle. If operations are independent, we should start them together using concurrency.
  for (const id of users) {
    await fetchUser(id);
  }

  console.log('Done');
}

main();

// 5 users × 1 second = 5sec
/**
Problem?
- These tasks are independent.
Does user 2 depend on user 1? - No.
Does user 3 depend on user 2? No.
- Then why wait?


First important rule
If async tasks are independent:
Avoid:
for (...) {
   await something()
}
Because it makes them sequential.
 */
