let userInput = parseInt(prompt("Enter any number here to see your result : "));

let result = ""; // রেজাল্ট রাখার জন্য একটি ভ্যারিয়েবল

if (userInput > 100 || userInput < 0) {
  result = "Invalid number";
} else if (userInput >= 80 && userInput <= 100) {
  result = "আপনার রেজাল্ট: A+";
} else if (userInput >= 70 && userInput <= 79) {
  result = "আপনার রেজাল্ট: A";
} else if (userInput >= 60 && userInput <= 69) {
  result = "আপনার রেজাল্ট: A-";
} else if (userInput >= 50 && userInput <= 59) {
  result = "আপনার রেজাল্ট: B";
} else if (userInput >= 40 && userInput <= 49) {
  result = "আপনার রেজাল্ট: C";
} else if (userInput >= 33 && userInput <= 39) {
  result = "অভিনন্দন! আপনি পাস করেছেন।";
} else {
  result = "দুঃখিত বস, আপনি ফেইল করেছেন।";
}

// এই লাইনটি আপনার রেজাল্টকে সরাসরি স্ক্রিনে লিখে দেবে
document.body.innerHTML = `<h1 style="text-align:center; margin-top:100px;">${result}</h1>`;


