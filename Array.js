/*
//Arrays in JS
//Collection of items

// strings -> immutable
// Array   -> mutable


let marks = [97, 75, 64, 36];
console.log(marks);
console.log(marks.length);


    // Looping over an Array
    print all elements of an array

    let heroes = ["ironman", "thor", "hulk", "shaktiman", ]
    for(let idx=0; idx<heroes.length; idx++){
        console.log(heroes[idx]);
    }

    let cities = ["delhi", "pune", "mumbai", "hyderabad", ]
    for(let city of cities){
       console.log(city.toUpperCase());
    }


       let marks = [85, 97, 44, 37, 76,60];

       let sum = 0;

       for (let val of marks){
        sum += val;

       }

       let avg = sum / marks.length;
       console.log('avg marks of the class = ${avg}');


       Array methods

       Push(): add to end

       Pop(); delete from end & return 

       toString(): converts array to String


       let foodItems = ["potato", "apple", "litchi", "tomato"];

       let foodItems = ["potato", "apple", "Litchi", "tomato"];
       console.log(foodItems);
       //foodItems.pop();
       console.log(foodItems.toString());
       console.log(foodItems);

       let marvelHeroes = ["thor", "spiderman","ironman"];
       let dcHeroes = ["superman", "batman"];
       let indianHeroes = ["shaktiman", "krish"];

       let heroes = marvelHeroes.concat(dcHeroes, indianHeroes);
       console.log(heroes);


      // Array Methods

       //Concat(): joins multiple arrays & returns result 

       //(): add to start
       //shift(): delte from start& return

       let marvelHeroes = ["thor", "spiderman", "ironman"];

       let val = marvelHeroes.shift();
       console.log("deleted ",val);

       Slice (): returns a piece of the array 
         
         slice(startldx, endldx)

         Splice (): change original arry (add,remove, replace)
           
            splice(statrtldx, delCount, newEl1...)

 let arr = [1, 2, 3, 4, 5, 6, 7];

 // arr.splice(2,2 101, 102);

 //Add Element
 //arr.splice(2, 0, 101);


 // Delete Element 
  //arr.splice(3, 1);

  // Replace Element
  arr.splice(3, 1, 101);*/

let companies = ["Blooberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

//companies.shift();

//companies.splice(2, 1, "Ola");

companies.push("Amazon");


