const searchBox = document.querySelector('#search-box');

//1. Define timer
let timer;

// 2. input event register
searchBox.addEventListener('input', function () {
  const query = this.value;

  // 2.1 clear the timer & also clear previous timer
  clearTimeout(timer);

  // 2.2 make the API call after 1 sec
  timer = setTimeout(function () {
    fetchData(query);
  }, 1000);
});

// 3. Actual work
function fetchData(query) {
  console.log('query form fetchData', query);
  // here make an API call
}

/**
 Flow for (cat): 
"c" press  →  #1 start
"a" press  →  #1 cancel, #2 start
"t" press  →  #2 cancel, #3 start
...1000ms koi press nahi...
             #3 complete → fetchData("cat") ✅
 */
