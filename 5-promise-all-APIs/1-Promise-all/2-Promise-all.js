function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('User data');
    }, 3000);
  });
}

function getOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Orders data');
    }, 2000);
  });
}

function getCart() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Cart data');
    }, 1000);
  });
}

async function fetchData() {
  const result = await Promise.all([getUser(), getOrders(), getCart()]);

  console.log(result);
}

fetchData();
/**
Output after 3 seconds:
[
 "User data",
 "Orders data",
 "Cart data"
]

Why 3 seconds?
Because all started together:
getUser   --------3 sec--------
getOrders ----2 sec----
getCart   --1 sec--

Total = slowest promise time

Promise.all preserves input order, not completion order.
Destructuring : const [  user,  orders,  cart ]  = await Promise.all([getUser(), getOrders(), getCart()]);
Promise.all has a fail fast behaviour :: Even though user takes 3 sec, Promise.all rejects as soon as one fails.

Rules:

Runs promises parallel ✅
Returns array ✅
Keeps input order ✅
Waits for all success ✅
One failure = entire failure ❌

- Promise.all() rejects early, but it does not cancel promises that are already running.
Tea finished
Toast failed
Error: Bread burnt 🔥
Egg finished
 */
