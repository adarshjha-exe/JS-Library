## Promise.all

- Missing **`await`** in front of `Promise.all([])`

```js
const data = await Promise.all([makeTea(), makeToast(), boilEgg()]);
```

- Promise.all() should be used when you have multiple independent async tasks that can run at the same time.

- Promise.all rejects immediately but does not cancel remaining promises.

```js
const p1 = new Promise((resolve) => {
  setTimeout(() => {
    console.log('P1 done');
    resolve('A');
  }, 2000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log('P2 failed');
    reject('Error B');
  }, 3000);
});

const p3 = new Promise((resolve) => {
  setTimeout(() => {
    console.log('P3 done');
    resolve('C');
  }, 5000);
});

async function test() {
  try {
    const result = await Promise.all([p1, p2, p3]);

    console.log(result);
  } catch (err) {
    console.log('Caught:', err);
  }
}

test();
```

output :

```text
(after 2 sec)
P1 done

(after 3 sec)
P2 failed
Caught: Error B

(after 5 sec)
P3 done
```
