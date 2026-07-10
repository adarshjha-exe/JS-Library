let userDetails = {
  name: 'Adarsh',
  age: 60,
  city: 'NY',
  printDetails: function (company, country) {
    console.log(
      this.name + ' is from ' + company + ' and from country ' + country,
    );
  },
};

userDetails.printDetails('google', 'India');

// userDetails2 don't have the function printDetails, we need to borrow it  from the object userDetails
let userDetails2 = {
  name: 'John Doe',
  age: 22,
  city: 'LA',
};

/**
 * Currently `this` in printDetails point to userDetails object, we want to point it to userDetails2
 */

// 1. call : function borrowing
userDetails.printDetails.call(userDetails2, 'dell', 'BLR');

// 2. apply (same as call , just arg passing is different)
userDetails.printDetails.apply(userDetails2, ['Samsung', 'SK']);

// 3. bind is same as call, just it will call later
let futureFunc = userDetails.printDetails.bind(userDetails2);
futureFunc('VMware', 'Finland');
