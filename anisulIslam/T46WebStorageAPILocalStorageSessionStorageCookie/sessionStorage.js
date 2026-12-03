// session storage store data as key/value(string) pairs in the browser for one session (data is lost when the browser tab is closed)

// setItem(key, value) - adds key/value pair to session storage
sessionStorage.setItem("userName", "Nazrul islam"); // key/value pair must be string, if not string it will be converted to string
sessionStorage.setItem("password", "1233453");
// getItem(key) - retrieves the value of the key from session storage
const sessionUserName = sessionStorage.getItem("userName"); 
console.log(sessionUserName); // Nazrul islam 

// removeItem(key) - removes the key/value pair from session storage
sessionStorage.removeItem("userName");

// clear() - removes all key/value pairs from session storage
sessionStorage.clear(); // removes all key/value pairs from session storage  

// session storage , when value is not string, it will be converted to string
const user = {
    name: "masunur Rahman",
    age: 25,
    country: "Bangladesh"
};
sessionStorage.setItem("user", JSON.stringify(user)); // convert object to string using JSON.stringify() method 

const retrievedUser = JSON.parse(sessionStorage.getItem("user")); // convert string back to object using JSON.parse() method
console.log(retrievedUser); // { name: "masunur Rahman", age: 25, country: "Bangladesh" }
