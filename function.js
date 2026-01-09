  //Function in Js 

/*function myFunction(msg){
    console.log("welcome to apna college!");
    console.log("we are learning JS");
    console.log("welcome to apna College");
    console.log("We are learning JS :)");

}

myFunction();
myFunction();


function myFunction(msg, n){
    // parameter -> input 
    console.log (msg * n);
}

myFunction("I love JS", 100);


// Function -> 2 numbers, sum

function sum(x, y){

    s = x + y;
    console.log("before return");
    return s;
    console.log ("after return");
}

let val = sum(3, 4);
console.log(val); 


//     Arrow Function

function sum(a, b){
    return a + b;
}

const arrowSum = (a, b) => {
    console.log(a+b);
};

// multiplication function

function mul(a,b){
    return a * b;
}

const arrowMul = (a, b) => {
    return a * b;
};

const printHello = () => {
    console.log ("hello");
}


function countVowels(str){
    let count = 0;
    for (const char of str){
        if (
            char === "a" ||
            char === "e" ||
            char === "i" ||
            char === "o" ||
            char === "u" 
        ) {
            count++;
        
    }
}
console.log (count);
}


//  forEach Loop in Arrays

let arr = [1, 2, 3, 4, 5];

arr.forEach((val) => {
    console.log(val);
});

let arr = ["pune", "delhi", "mumbai"];

arr.forEach((val, idx, arr) => {
    console.log(val.toUpperCase(), idx, arr);
});


let nums = [67, 52, 39];

let calcSquare = (num) => {
    console.log (num * num);
};

nums.forEach(calcSquare);



// Some More Array Methods 

Map

//Creates a new array with the results of some operation. the value its callback returns are use to from new array 


let nums = [67, 52, 39];

let newArr = nums.map((val) =>{
    return val * 2;
});

console.log(newArr);

let calcSquare = (num) => {
    console.log(num * num);
};



let arr = [1, 2, 3, 4, 5, 6, 7];

let evenArr = arr.filter((val) => {
    return val > 3;
});

console.log(evenArr);

let arr = [5, 6, 1, 101, 3];

const output = arr.reduce((prev, curr) => {
    return prev < curr ? prev : curr;

});
console.log(output);



let marks = [97, 64, 32, 49, 99, 96, 86];

let toppers = marks.filter((val) => {
    return val > 90;

});

console.log(toppers);*/




let n = prompt("enter a number: ");

let arr = [];

for (let i = 1; i <= n; i++){
    arr [i - 1] = i;
}

console.log(arr);

let sum = arr.reduce((res, curr) => {
    return res + curr;

});

console.log("sum = ", sum);

let factorial = arr.reduce((res, curr) => {
    return res * curr;
});

console.log("factorial = ", factorial);



