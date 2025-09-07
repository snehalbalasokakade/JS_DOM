console.log("Hello World");
 
//using id
let x = document.getElementById("Hello00000"); //inside JS file
console.dir(x);

//using className
 let y = document.getElementsByClassName("Hello1"); //inside js file
 console.dir(y);
 console.log(y);

 //using TagName
 let z = document.getElementsByTagName("p");
 console.dir(z);
 console.log(z);

 //Using QuerySelector using className
 let a = document.querySelector(".Hello1"); //query selector using className
 console.dir(a); //returns first element

 //Using querySelectorAll using className
let b = document.querySelectorAll(".Hello1"); //query selector using className
console.dir(b); //returns all elements

console.dir(a.tagName);//tagName
