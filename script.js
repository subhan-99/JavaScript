        /*    Operators in JS
Used to perform some operation on Data

Arithemetic operators
   
   +, -, *,/
   Modulas
   Exponention
   Increment ++
   Decrement -- 



 //let a = 5;
 //let b = 2;

  console.log("a = ", a,"& b = ", b);
  console.log("a + b =", a+b);
  console.log("a - b =", a-b);
  console.log("a * b =", a*b);
  console.log("a / b =", a/b);
  console.log("a % b =", a%b);
  console.log("a ** b =", a**b);


  // Unary Operator

 let a = 5;
 let b = 2;

 console.log("a = ", a,"& b = ", b);
 console.log("a-- = ",a--); //4
 console.log("a = ", a);
  

 // Assignment Operators

 //= += -= *= %= **=

 let a = 5;
 let b = 2;

 a **=4; // a = a + 4
 console.log("a = ", a);*/

 //Comparision Operators

 //let a = 5; //number
 //let b = "5";  //string -> number

 //console.log("a !== b", a !== b); //true
 //console.log("5 != 2", a != b); //false


 // let a = 5; 
  //let b = "5"; 

  //console.log("5 < 3" , a < b);

  /*Logical Operators

  Logical AND &&

  Logical OR ||

  Logical NOT !

  let a = 6;
  let b = 5;

  console.log("!(6<5) = ", !(a === 6));


             //Conditional statements

    let age = 18;

   if (age >= 18)  {
      console.log (" you can vote");
       }

    if (age < 18){
       console.log("you cant vote");
    } 

        //Ex.2

        let mode = "light";
        let color;

        if (mode === "dark"){
            color = "black";

        }
         if (mode === "light"){
            color = "white";
         }

         console.log(color);


        Ex.3

         let age = 18;

         if(age>=18){
            console.log("vote");
         }
         else{
            console.log("not vote");
         } 

            // odd or even
            let num = 20;

            if(num%2 ===0){
                console.log(num,"is even");

            }
            else{
                console.log(num,"is odd");
            } 

            

            //    else-if Statement

   let mode = "dark";
   let color;

   if (mode === "dark"){
      color = "black";

   }
   else if (mode === "blue"){
      color = "blue";

   }
   else if (mode === "pink") {
      color = "pink";
      }
      else{
         color ="white";

      }
      console.log(color);


         //ternory operator

         let age =20;

         age>= 18 ? console.log("adult") :console.log ("not adult");


          //             practice questions

 //Ques.1 get user to input a number using prompt("emter a number :"). Check if the number is a multiple of 5 or Not .


 let num = prompt("enter a number:");

 if(num % 5 === 0){
   console.log(num,"is a multiple of 5")
 } else{
   console.log(num, "is Not a multiple of 5");
 }*/


  // Ques2. write a code which can give grades to students according to their scores:



  let score = prompt("enter your score (0-100):");
  let grade;

  if(score >= 90 && score <= 100){
   grade = "A";
  }
  else if (score>= 70 && score <= 89){
   grade = "B";
} else if (score >= 60 && score <= 69){
   grade = "C";
}else if (score >= 50 && score <=59){
   grade = "D";

}else if (score >= 0 && score <=49){
   grade = "F";
}
console.log("according to your scores, your grade was: ",grade);

