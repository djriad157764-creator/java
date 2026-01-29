// ---------------space frist & last trim------------

let country = "   bangladesh  "
let thana = "bangladesh "
if (country.trim() === thana.trim()){
   console.log('wow win')
}else{
    console.log('Sorry')
}

// --------------toLowerCase === toLowerCase--------------

let mka = "MaMa Ay Bari jMuJN";
const msj = "mAmA";
console.log(mka.toLowerCase());
if (mka.toLowerCase === msj.toLowerCase) {
  console.log("yaah i am won the game");
} else {
  console.log("ay aj bari ");
}

// -----------immutable-----

mka[0]='i'
console.log(mka)

// --------mutable---------

let fruts =[98,56,56,4,53,54,53,54]
console.log(fruts)
fruts [3] = 999;
console.log(fruts)
