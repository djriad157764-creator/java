// ---loop---

// 1.for--loop--
// 2.while--loop--
// 3.do--while---
// 4.for--of--
// 5.for--in--

let num = [43, 34, 445, 2, 24, 345, 345, 4]

let friends = ["Alom", 'Rakib', 'Sumon', 'Sobuj'];

// -------------------for--------loop-----------
for (let nu =0; nu<num.length;nu++){
    // console.log(num[nu])
}
for(let i =0; i<friends.length; i++){
    // console.log(friends[i])
}

// -------------------while--------loop-----------
let mm =0;
while(mm<num.length){
    // console.log(num[mm])
    mm++;
}
let i =0;
while(i<friends.length){
    // console.log(friends[i])
    i++;
}

// -------------------for-of--------loop-----------
for(let kk of num){
    // console.log(kk)
}
for(let friend of friends){
    // console.log(friend)
}