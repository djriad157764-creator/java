// task 1 revers &  join

let colors = ['red', 'yellow', 'green', 'blue'];
let revers = colors.reverse().join('-');
console.log(revers)

// task 1 condition &  loop


for(let i =0; i<20; i++){
    if(i % 2 ===0){
        console.log('even number',i)    //even number
    }
    else if(i % 2 !==0){
        console.log('Odd number',i)    //odd number
    }
}


// task 1  Object & condition

let shoppingCard ={
    product:'Laptop',
    price:45000,
    isMember:true
}

if(shoppingCard.isMember === true){
    console.log('You get 10% discount')
}else{
    console.log('Please Subscribe to get discount')
}



// bonus

for(let i =1; i<=30; i++){
    if(i % 5 ===0){
        console.log('High Five')
    }
else{
    console.log('only number',i)
}
}