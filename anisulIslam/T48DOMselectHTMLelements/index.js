// getElementById
//document.getElementById("heading1").innerHTML = "Hello"; 
var myHeading = document.getElementById("heading1");
myHeading.innerHTML = "Hello";

document.getElementById("para").innerHTML = "Bye"; 

document.getElementById("heading2").innerHTML = "good bye"; 

// getElementsByTagName
//document.getElementsByTagName("h2")[0].innerHTML = "Hello from h2 tag"; 
var myHeadings = document.getElementsByTagName("h2");
myHeadings[0].innerHTML = "Hello from h2 tag";
myHeadings[1].innerHTML = "Bye from h2 tag";

// getElementsByClassName
//document.getElementsByClassName("para")[0].innerHTML = "Hello from para class"; 
var myParas = document.getElementsByClassName("para");
myParas[0].innerHTML = "Hello from para class";
myParas[1].innerHTML = "Bye from para class";