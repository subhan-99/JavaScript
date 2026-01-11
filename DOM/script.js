//console.log("hello");

// let button = document.getElementById("myId");// h1
// console.dir (heading);


// let headings = document.getElementsByClassName("myClass");
// console.dir(headings);
// console.log(headings);

//let div = document.querySelector("div");
//console.dir(div);  // inner html


// let h2 = document.querySelector("h2");

// console.dir(h2.innerText);

// h2.innerText = h2.innerText + "from Apna College students";



// let h2 = document.querySelector("h2");

// console.dir(h2.innerText);

// h2.innerText = h2.innerText + "from Apna College students";

let divs = document.querySelectorAll(".box");

let idx = 1;
for (div of divs){
    div.innerText ='new unique value ${idx}';
    idx++;
}