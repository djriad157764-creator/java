let isLeader = false;
let price = 900;

if (isLeader === true) {
  price = 0;
} else if (price === 1000) {
  price = price / 2;
} else {
  price = price + 100;
}

console.log(price);
