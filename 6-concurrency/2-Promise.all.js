/**
Problem with previous code
A, B, C are independent.
So why wait?
We can start all at once.
 */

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

  console.time('timer');

  const promises = users.map((id) => {
    return fetchUser(id);
  });

  const result = await Promise.all(promises);

  console.log(result);

  console.timeEnd('timer');

  console.log('Done');
}

main();

/**

This line:

javascript
const promises = users.map((id)=>{
    return fetchUser(id);
});


- map() is synchronous.
Meaning:
It will loop through all users immediately.
map iteration 1, id= 1
Runs:
fetchUser(1)
Inside: return new Promise(...)
Creates: Promise-1
state: pending
Then: setTimeout(...1000)
Timer starts: Timer-1 started
fetchUser returns: Promise-1 (pending)

map stores it.

Array currently:

promises = [
  Promise-1(pending)
]
  map iteration 2.....

Finally : 
[
  Promise { <pending> },
  Promise { <pending> },
  Promise { <pending> },
  Promise { <pending> },
  Promise { <pending> }
]

Current situation : 
we have 5 timers running together:
They are parallel in time (concurrent).

At 0 second:
fetchUser(1) started
fetchUser(2) started
fetchUser(3) started
fetchUser(4) started
fetchUser(5) started

They are running together.

Timeline:
0 sec
User1 -------------
User2 -------------
User3 -------------
User4 -------------
User5 -------------

              1 sec
All finished
```

---

Output:

After 1 second:

Fetched user: 1
Fetched user: 2
Fetched user: 3
Fetched user: 4
Fetched user: 5

[1,2,3,4,5]

timer: ~1000ms

Done


# Important Gotcha 1

`Promise.all` does not start promises.

Example:
const p1 = fetchUser(1);
console.log("hello");

Output:
hello
(after 1 sec)
Fetched user:1

Nobody awaited it. Still it started. 
- Promise.all keeps original order.

**/
// #####################################################################################
/*
Problems :
But now new production problem appears

Imagine:
const users = [1,2,3,...100000]

You do:
await Promise.all(
 users.map(id=>fetchUser(id))
)

What happens?  You start : 100000 API calls at the same time


Problems:
* server overload
* rate limit errors
* database connection exhausted
* memory increase
* API blocks you

So:
Sequential: safe but slow ❌
Promise.all: fast but dangerous at huge scale ❌

Need middle solution:  Run only N requests at once

Example:
Only 10 users at a time
That brings us to: Batching 
*/
