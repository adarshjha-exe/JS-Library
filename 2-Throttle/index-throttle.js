// 1
let lastTime = 0;

const btn = document.getElementById('btn');
const output = document.getElementById('output');

btn.addEventListener('click', function () {
  let abhi = Date.now();

  // 2
  if (abhi - lastTime >= 2000) {
    //3
    lastTime = abhi;
    actualWork();
  } else {
    output.innerText = '2 second nahi hue abhi tak';
  }
});

function actualWork() {
  document.getElementById('output').innerText =
    'Function Run at: ' + new Date().toLocaleTimeString();
}
