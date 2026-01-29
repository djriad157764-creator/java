
// -------------revers----------way------1-----------

const sentence = 'I am a Web developer.'
let revers = '';
for (const letter of sentence){
    revers = letter + revers;
}
console.log(revers,": ------revers--------way----------1----- ")

// ------------------way-------2------------

let reve =''
for(let i = 0; i<sentence.length; i++){

    // console.log(sentence[i])
    const leta = sentence[i]
    reve = leta + reve;
}
console.log(reve,": --------------------way----------2-----");

// -------------shortcut----way-------3------------

const rever = sentence.split('').reverse().join('');

console.log(rever,": -----shortcut-------way----------3-----  ")
