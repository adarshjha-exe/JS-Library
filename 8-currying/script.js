// Normal function
function add(a, b, c) {
  return a + b + c;
}

console.log(add(2, 3, 4));

// currying function
function add2(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add2(2)(3)(6));
