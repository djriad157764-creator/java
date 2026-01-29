
// ---------slice---------

const adress = 'monir'
const part = adress.slice(0,4)
console.log(part)

// ------------split-------------

const sentance = 'I am a webdeveloper and a desiner'
console.log(sentance.split(' '))

// ----------------Add----------------

const first = 'Md'
const last = 'Riad'
const fullName = first + ' ' + last;
console.log(fullName)

// ----------------join----------------

const my = [ 'I', 'am', 'a', 'webdeveloper', 'and', 'a', 'desiner' ]
console.log(my.join('||'))

// ----------------concat----------------

const friends1 = 'Sobuj'
const friends2 = 'Juwel'
const frs = friends1.concat(' ').concat(friends2)
console.log(frs)

// ---------------include------------

console.log(friends1.includes('o'))