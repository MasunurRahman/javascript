// json beautifier link: https://codebeautify.org/jsonviewer
// json pathfinder link: https://jsonpathfinder.com/ 
//json data to schema converter website - https://www.liquid-technologies.com/online-json-to-schema-converter
//json schema validator - https://www.jsonschemavalidator.net/ 
// For more : w3schools json tutorial link: https://www.w3schools.com/js/js_json_intro.asp & Tutorialspoint json tutorial link: https://www.tutorialspoint.com/json/index.htm

// accessing json data from json file
const data = require('./friendsData.json');
console.log(data);
console.log(data.friends[0]);
console.log(data.friends[0].age);

data.friends[0].name = "John Doe";
console.log(data.friends[0].name);

delete data.friends[0].name ;
console.log(data);

// using for in loop to iterate over the object 
for(x in data){
    console.log(x);
    console.log(data[x]);
}
/*for(x in data.friends){
    console.log(data.friends[x].name);
}*/

// converting javscript object to json string 
const data2 = {
    name : "rakib",
    age : 25
}
console.log(JSON.stringify(data2));

// converting json string to javascript object
const data3 = '{"name":"sakib","age":35}';
console.log(JSON.parse(data3));