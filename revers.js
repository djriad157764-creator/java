// -------------revers----------way------1-----------

const sentence = "I am a Web developer.";
let revers = "";
for (const letter of sentence) {
  revers = letter + revers;
}
console.log(revers,": ------revers--------way----------1----- ")

// ------------------way-------2------------

let reve = "";
for (let i = 0; i < sentence.length; i++) {
  console.log(sentence[i])
  const leta = sentence[i];
  reve = leta + reve;
}
console.log(reve,": --------------------way----------2-----");

// -------------shortcut----way-------3------------

const rever = sentence.split("").reverse().join("");

console.log(rever,": -----shortcut-------way----------3-----  ")

  // revers array
let numbers = [43, 34, 734, 834, 234, 345, 55];
numbers.reverse();
console.log(numbers);


// for loop diye revers

let re_vers =[];
for (let i of numbers) {
      re_vers.unshift(i);
    }
    console.log(re_vers);

let re_e = [];
for(let i =0; i<numbers.length; i++){
    const nnn = numbers[i];
    re_e.unshift(nnn);
}
console.log(re_e)


let re_vers_num =[];
for ( let i =numbers.length-1; i>0; i--){
    const nn = numbers[i];
    re_vers_num.push(nn)
}
console.log(re_vers_num)