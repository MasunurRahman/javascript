// web storage API - allows to store & retrieve data in the browser
// web storage API - there are two types of web storage API
// 1. local storage - stores data with no expiration date
// 2. session storage - stores data for one session (data is lost when the browser tab is closed)
// local storage store data as key/value(string) pairs in the browser 

// setItem(key, value) - adds key/value pair to local storage
localStorage.setItem("userName", "anisul islam"); // key/value pair must be string, if not string it will be converted to string
localStorage.setItem("password","123"); 

// getItem(key) - retrieves the value of the key from local storage
const userName = localStorage.getItem("userName"); 
const userPassword = localStorage.getItem("password");  
console.log(userName,userPassword); // anisul islam 123 

// update the value of the key in local storage
localStorage.setItem("userName", "anisul");

// removeItem(key) - removes the key/value pair from local storage
localStorage.removeItem("password");

// if the value is not string, it will be converted to string 
const countries = ["Bangladesh", "India", "Pakistan", "Nepal"];
localStorage.setItem("countries",JSON.stringify(countries)); // convert array to string using JSON.stringify() method 

// get the value of the key from local storage and convert it back to array using JSON.parse() method
const countriesArray = JSON.parse(localStorage.getItem("countries")); // ["Bangladesh", "India", "Pakistan", "Nepal"]
console.log(countriesArray); // ["Bangladesh", "India", "Pakistan", "Nepal"]

// clear() - removes all key/value pairs from local storage
localStorage.clear(); // removes all key/value pairs from local storage




// cookie - small piece of data stored in the browser, it is sent to the server with every request
// set cookie
document.cookie = "userName=anisul islam; expires=Thu, 4 Dec 2026 17:19:00 GMT; path=/"; // key=value; expires=date; path=path