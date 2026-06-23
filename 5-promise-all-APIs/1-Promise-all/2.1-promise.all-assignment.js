/**
 Create:

makeTea() → 2 sec
makeToast() → 3 sec
boilEgg() → 5 sec

First do with normal await (should take 10 sec)

Then convert using Promise.all() (should take 5 sec)
 */

function makeTea() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Tea Done');
    }, 2000);
  });
}

const makeToast = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Toast Done');
    }, 3000);
  });
};

const boilEgg = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Egg boiled Done');
    }, 5000);
  });
};

// 1. Normal await way
// const fetchData = async () => {
//   console.time();
//   const tea = await makeTea();
//   const toast = await makeToast();
//   const egg = await boilEgg();
//   console.timeEnd(); // default: 10.006s

//   console.log(tea, toast, egg); // Tea Done Toast Done Egg boiled Done
// };

// 2. using promise.all
async function fetchData() {
  console.time();
  const data = await Promise.all([makeTea(), makeToast(), boilEgg()]);
  console.timeEnd(); // default: 5.002s
  console.log(data); // output : [ 'Tea Done', 'Toast Done', 'Egg boiled Done' ]
}

fetchData();
