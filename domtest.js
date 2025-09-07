//DOM Manipulation Properties
//tagName : returns tag for element nodes
//innerText : returns the text content of the element and all its children
//innerHTML : returnsthe plain text or HTML contents in the element
//textContent: returns textual content even for hidden elements


//using tagName
let a = document.querySelector(".Hii");
console.dir(a.tagName); 

//using innerText
let div = document.querySelector("div");
console.dir(div.innerText); //get innerText

//using innerHTML
console.dir(div.innerHTML); //get innerHTML

//using textContent
let heading = document.querySelector("h1");
console.dir(heading.textContent);

