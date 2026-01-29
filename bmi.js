


const weight = 80;
const heightInInches = 63; // ৫ ফুট ৩ ইঞ্চি = ৬৩ ইঞ্চি
const heightInMeters = heightInInches * 0.0254;

const bmi = weight / (heightInMeters * heightInMeters);

console.log("boss, this is your BMI " + bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("eat more foods, for more weight।");
}
else if (bmi >= 18.5 && bmi <= 24.9) {
    console.log("owo!, you are so fit");
} 
else {
    console.log("over weight, some exarsize");
}



<div class="visme_d" data-title="Webinar Registration Form" data-url="6vzod443-untitled-project?fullPage=true" data-domain="forms" data-full-page="true" data-min-height="100vh" data-form-id="163754"></div><script src="https://static-bundles.visme.co/forms/vismeforms-embed.js"></script>