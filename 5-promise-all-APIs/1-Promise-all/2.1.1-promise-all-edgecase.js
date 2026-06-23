// Promise.all() = fail fast ❌ + no cancellation of already running promises ✅.

const makeTea = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Tea finished');
      resolve('Tea Done');
    }, 2000);
  });
};

const makeToast = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log('Toast failed');
      reject('Bread burnt 🔥');
    }, 3000);
  });
};

const boilEgg = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Egg finished');
      resolve('Egg boiled Done');
    }, 5000);
  });
};

const fetchData = async () => {
  try {
    const result = await Promise.all([makeTea(), makeToast(), boilEgg()]);

    console.log(result);
  } catch (error) {
    console.log('Error:', error);
  }
};

fetchData();

/**
 * output :
Tea finished
Toast failed
Error: Bread burnt 🔥
Egg finished
 */
