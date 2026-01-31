

// task 1 Variables & Data Type 

var str ='Riad'; 
let num = 45;
const boolean = true;

console.log(typeof str, str);
console.log(typeof num, num);
console.log(typeof boolean, boolean)
console.log(typeof null);
console.log(typeof undefined)

// task 2 operators & condition

let totalAmount = 500;
let discountParcent =20;
hasCoupon =true;
if(totalAmount>500 && hasCoupon){
    // 20% discount
    let discountAmount  = totalAmount * discountParcent / 100;
    finalAmount = totalAmount- discountAmount;
   console.log(finalAmount)
}else{
    console.log('pay full amount:',totalAmount)
}

// task 3 loop & array

let price = [100, 250, 400, 50, 800]
for(let i =0; i < price.length; i++){
    if(price[i] > 200){
        console.log(price[i])
    }
}
price.push(999);
console.log(price)

// task 4 string & object 

let course = {
    name : 'JavaScript Mastery',
    duration:'3 Months',
    isCompleted: false
}
let nam=course.name;
console.log(nam)
console.log(nam.slice(0,4))
course.mentor='Maya'
console.log(course)