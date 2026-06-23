/**
 * requirement : 
We have:
const users = [1,2,3,4,5,6,7,8,9,10]
We want: Maximum running = 3 
Meaning: Start:
running = 3 [1] [2] [3] 
waiting:
4 5 6 7 8 9 10 
When 2 finishes:[1] [ ] [3] {empty slot found} 
start 4 --->  [1] [4] [3] This is the whole idea.
 */

/**
p-limit mechanism : 
Step 1: p-limit sets a rule — only N tasks can run at the same time.
Step 2: You give p-limit your tasks {as functions, not as running promises}.
Step 3: p-limit starts the first N tasks right away.
Step 4: The rest of the tasks wait in a queue.
Step 5: When one running task finishes, p-limit takes the next task from the queue and starts it.
Step 6: This keeps going until every task in the queue is done.

 * if user 5 fails : 
        - Promise.all becomes dangerous
        - why Promise.allSettled exists
        - then add retry + backoff
 
* At the core, p-limit only has 3 ideas:
    - activeCount → how many promises are running now
    - queue → waiting functions
    - next() → start next task when a slot becomes free

*/

function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Fetched user:', id);

      resolve(id);
    }, 1000);
  });
}

import pLimit from 'p-limit';
const limit = pLimit(3);

async function main() {
  const users = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const promises = users.map((id) => {
    return limit(() => {
      return fetchUser(id);
    });
  });

  const result = await Promise.all(promises);

  console.log(result);
}

main();
