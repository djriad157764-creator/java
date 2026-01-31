

// task1-----Array--operation---

let student =['Riad', 'Maya', 'Rahul']
student.push('Boss')
console.log(student)
let name = student;
let remove = student.shift();
console.log(remove,student)

// task2-----Object--operation---

let phone = {
    brand:'samsung',
    model:'S23',
    price: 8000
}
phone.is5G=true;
delete phone.price
let key = Object.keys(phone).length;
console.log(phone,key)

// task3-----String--&--Slice---operation---

let message = 'WelcomeToJavaScript';
console.log(message.slice(9,13))
console.log(message.indexOf("Script"))

// task4-----Function--&--Array---operation---

let processNumber =[10, 20, 30, 40];
processNumber.push(99);
processNumber.shift();
// return console.log(processNumber)

// task5---loop--&--String----operation---

let str ='JavaScript';
for(let i =0; i<str.length; i++){
    console.log(str[i])
}

// task6-----Object--&--loop--operation---


let myProfile = {
    name:'Riad',
    role:'Boss',
    status:'Learning'
}
for(let my in myProfile){
    console.log(my,myProfile[my])
}