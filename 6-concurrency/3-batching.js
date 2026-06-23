/**
Instead of:  Run 100000 together
Do: Run first 3 {wait} Run next 3 {wait} Run next 3
Batch size = 3
Flow:
Users: [1,2,3,4,5,6,7,8,9]
Batch 1: 1 2 3  running
{wait all finish}
Batch 2: 4  5 6  running
{wait all finish}
Batch 3: 7 8  9 running
 */

// same fetchUser logic
function fetchUser1(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Fetched user:', id);
      resolve(id);
    }, 1000);
  });
}

// for mock the delay for particular user
function fetchUser2(id) {
  const delay = id === 3 ? 10000 : 1000; // for user 3 delay for 10 sec (rest everything is same)

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Fetched user:', id);
      resolve(id);
    }, delay);
  });
}

// Implement batching
async function main() {
  const users = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const batchSize = 3;

  for (let i = 0; i < users.length; i += batchSize) {
    const batch = users.slice(i, i + batchSize);
    console.log('Processing the batch', batch);

    await Promise.all(batch.map((id) => fetchUser2(id)));
  }
}

main();

/**
 * Batching limits load, but the problem is the next batch cannot start until every item in the current batch finishes. One slow task blocks the whole batch. in ou case user 3 take 10 sec to process
 * 
 * 
 *To fix this issue we need smarter system, Requirement:
Maximum 3 running , but
whenever one finishes,
start next immediately

slots = 3
[1][2][3]   ---> 2 finished?
[1][4][3]   ---> 1 finished?
[5][4][3]
 */
