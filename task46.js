

// Task 1 string and variable

let myName = 'Riad';
let myFavoraiteLangueas = 'JavaScript';
let greet = `'Hello, My Name is ${myName}, And I Love ${myFavoraiteLangueas}'`;
// console.log(greet);

// Task 2 condition

let score = 80;
if (score >= 80){
    // console.log('Boss, You get GPA 5 ');
}else{
    // console.log('Boss, try again')
}

// Task 3 Array and loop using forEach

// forEach method use kore niche deya array er element gula ke ekta string er moddhe convert kara holo.

let myFovoraiteFood = ['Rice', 'apple', 'biriany', 'polao'];
let foods = '';
myFovoraiteFood.forEach(function(food){
    foods += food + ' ';
});
// console.log(foods);

let food ='';
for(let i =0; i<myFovoraiteFood.length; i++){
    food =food + myFovoraiteFood[i] + ' ';
}
// console.log(food)

for(let food_s of myFovoraiteFood){
    // console.log(food_s)
}

// task 4 object and methods

let car1 ={
    brand:'Toyota',
    model:'Corolla',

}
car1.start = function(){
    console.log('The car is starting...')
}
// startCar = car1.start();


// task 5 mix 


const students =[]
let std1 ={
    id:1,
    name:"Siyam",
    points:90
}
let std2 ={
    id:1,
    name:"Riad",
    points:75
}
let std3 ={
    id:1,
    name:"maya",
    points:85
}
let std4 ={
    id:1,
    name:"Rakib",
    points:95
}

students.push(std1, std2, std3, std4);

for(let student of students){
    if(student.points>=90){
        // console.log(student.name)
    }
}

// task 6 function

function name(userName){
    console.log(`Hi! My Name is ${userName}. I am maya's Boss`)
}
