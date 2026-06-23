// why promise.all ?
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

// 1. normal way
async function fetchData() {
  const user = await getUser();
  const orders = await getOrders();
  const cart = await getCart();

  console.log(user);
  console.log(orders);
  console.log(cart);
}

fetchData();
/**
Total time :  3 sec + 2 sec + 1 sec = 6 sec
Because each waits for the previous one.
 */
