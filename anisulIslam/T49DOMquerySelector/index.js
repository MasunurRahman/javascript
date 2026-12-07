// querySelector - getElementById, getElementsByClassName, getElementsByTagName, ei 3 tar kaj query selector diye kora jay.
 
document.querySelector("#pid").innerHTML = "this is changed"; // id diye select korte # use kora hoy.
document.querySelector(".pid").innerHTML = "this is changed"; // class diye select korte . use kora hoy.
document.querySelector("h1").innerHTML = "this is changed"; // tag diye select korte tag name use kora hoy.


document.querySelector("a").innerHTML = "text"; // first a tag select kore text change kora hoyeche.

document.querySelector("li a").innerHTML = "new text"; // first li er first a tag select kore text change kora hoyeche.

//document.querySelector(".my-div a").innerHTML = "old text"; // first my-div class er first a tag select kore text change kora hoyeche.

document.querySelector(".my-div #link").innerHTML = "old text"; // first my-div class er first a tag select kore text change kora hoyeche.

//querySelectorAll    
document.querySelectorAll("h2")[0].innerHTML = "solid text";
document.querySelectorAll("h2")[1].innerHTML = "italic text";