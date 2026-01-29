// // console.log(Boolean([]))

// // let a = [1,2,3]
// // let [x,y] = a;
// // console.log(x,y)

// // console.log(typeof null)


// let s = "boss";
// console.log(s.slice(0,2))




// Free Drinks
//     - Burger more than 500tk: free Coke
//     - Else Coke: 30tk

// let barger = 400;
// let coke = 30;

// if (barger > 500){
//     coke = "free";
// }else{
//     coke = "30";
// }
// console.log(coke)



// let barger = 510;

// let  coke = 30;

// if (barger > 500){
//     coke = "free";
// }else{
//     coke = "30";
// }
// console.log(coke)


// BMI Calculator and Health Category

// Create a JavaScript program that calculates the Body Mass Index (BMI) and assigns a health category based on the BMI value. Use nested if-else statements to determine the health category.

//     - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
//     - BMI < 18.5, you are underweight.
//     - BMI >= 18.5 and BMI <=24.9, you are normal.
//     - BMI >=25 and BMI <= 29.9, you are overweight.
//     - Otherwise, you are obese.

// // */

// let weight = 10;
// let height = 63;
// let heightMiter = height * 0.0245;
// let BMI  = weight / (heightMiter * heightMiter);
// console.log(BMI)

// if (BMI < 18.5){
//     console.log("you are underweight")
// }else if(BMI >= 18.5 && BMI <=24.9){
//     console.log("you are normal")
// }else if(BMI >= 25 && BMI <= 29.9){
//     console.log("you are Overweight")
// }else{
//     console.log("you are obese")
// }









// if you get more then 80 then inside your friend score. 
//     If your friend get more than 80. then go for a lunch. 
//     if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
//     if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
//     if your friend get less than 40, block your friend
// if you get less than 80 go to home and sleep and act sad

// Note: 
// use nested if-else-if-else


let myScore = 120;
let friendScore = 30;

if(myScore >= 80){
    if(friendScore >= 80){
        console.log("go for a lunch")
    }else if(friendScore < 80 && friendScore >=60 ){
        console.log("good luck next time")
    }else if(friendScore < 60 && friendScore >=40){
        console.log("friend's message unseen")
    }else{
        console.log("block your friend")
    }
}else{
    console.log("go to home and sleep and act sad")
}