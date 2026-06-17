// #################### SPREAD on {} ####################
let personal = { name: 'Adarsh', age: 22 };
let work = { company: 'Google', role: 'Dev' };

// 1. merge 2 object
let final = { ...personal, ...work }; // { name: 'Adarsh', age: 22, company: 'Google', role: 'Dev' }

// 2. copy object
const newWork = { ...work }; // shallow copy

// 3. Object update
const newWork2 = { ...work, company: 'Microsoft' }; // { company: 'Microsoft', role: 'Dev' }

//##################################### REST ########################################
let userFromDB = {
  name: 'Rahul',
  email: 'rahul@gmail.com',
  password: 'hashed_password_123', // yeh frontend ko nahi bhejna
  role: 'admin',
};

// 1. destructuring only in LAST
const { password, ...safeUserDetails } = userFromDB;
res.send(safeUserDetails); // { name: 'Rahul', email: 'rahul@gmail.com', role: 'admin' }
