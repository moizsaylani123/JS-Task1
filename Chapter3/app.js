// 1
var age = 15;
alert(`I am ${age} years old`);
// 2
var N = localStorage.getItem("No.of visits"); // yahan kuch nahi to 0 hoga
// matlab N me agar kuch naho to 1 ka izafa hoga
if (N == null){
    N = 1;
}
else{
    N = Number(N) + 1;  // pehle se kuch hone par bhi ek ka izafa hoga
}
// ab jo N me izafa hoa hay wo localstorage me stor hoga
localStorage.setItem("No.of visits",N);
// awr N ki value print hogii
alert(`You have visited this site ${N} times.`);
// yahan dobara local storage ka use nahi karna

//3
var birthYear = 1990;
document.write(`my birth year is ${birthYear}<br>`);
document.write(` \n Data Type of my declared Variable is ${typeof birthYear}<br>`);

// 4
var name = prompt("enter your name:");
var productTitle = prompt("which product do you want?");
var quantity = prompt("how much products do you want?");
document.write(`${name} ordered ${quantity} ${productTitle}(s) on XYZ Clothing Store`);


