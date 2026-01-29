

"I will invest at least 6 hrs every single day for next 60 days!" this message 60 times. So display this.



//------ 1.---while----loop

let msge = "I will invest at least 6 hrs every single day for next 60 days!";
let count = 0;
while(count <= 1){
    console.log(msge)
    count++
}
// ----------for loop------

let mss = "I will invest at least 6 hrs every single day for next 60 days!"
for(let count = 0; count <=60; count++){
    console.log(mss)
}





Subtask-1:

Find all the odd numbers from 61 to 100.


//------ 1.---while----loop

let num = 61;
while(num <=100){
    if(num % 2 ===1)
    console.log("odd number",num)
    num++;
}

 
for loop Find all the odd numbers from 61 to 100.

// ----------for loop------

for(let num =61; num <=100; num++){
    if(num % 2 ===1)
    console.log("odd number",num)
}







Display sum of all the odd numbers from 91 to 129.
let sum = 0;
for(let num = 91; num <=129; num++){
    if(num % 2 ===1)
    sum = sum + num;
}

// -----------while---loop-------

let num =61;
while(num <=100){
   if(num % 2 === 1) 
    console.log(num)
    num++
}
// ---------for---loop--------

for(num  =61; num<=100; num = num+2){
    console.log(num)
}



Find all the even numbers from 78 to 98.


// ----------wile--loop-----

let num =78;
while(num <=98){
    console.log(num)
    if(num % 2 ===0)
console.log("even number",num)
    num++;
}


 let num = 78;
 while(num <=98){
     console.log(num)
     if(num % 2===0)
         console.log("even number",num)
     num++;
    }





Subtask-1:

 Display sum of all the odd numbers from 91 to 129.;

 let num = 91;
 let sum = 0;
 while(num <=129){
     if(num % 2 ===1)
     sum = sum + num;
     num++;
 }
 console.log(sum);

let num = 61;
while(num <=100){
    console.log(num)
    if(num % 2===1)
        console.log("odd number",num)
    num++;
}
let num = 91;
while(num <=129){
    if(num % 2 ===1)
    console.log("odd number",num)
    num++;
}
for(let num = 91; num <= 129; num= num+){
    console.log(num)
}



Display sum of all the even numbers from 51 to 85.

let num = 51;
let sum =0;
while(num <=85){
    console.log(num)
    sum = num + sum;
    num++
}
console.log(sum)

programming hero*/


while loop Generate a multiplication table for number 9

let i =1;
while (i<=10){
   const result = 9 * i;
    i++;
    console.log(`9 x ${i} = ${result}`);
}


Generate a multiplication table for number 9

for(let i = 1; i <= 10; i++){
    const result = 9 * i;
    console.log(`9 x ${i} = ${result}`);
    
}


*programming hero*/
***

Implement a countdown timer that counts down from 81 to 65.


for(i = 81; i >= 65; i--){
    console.log(i)
}