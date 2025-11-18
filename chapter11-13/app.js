
var ch = prompt("Enter a character:");

if (ch.length !== 1) {
    alert("Please enter ONLY one character.");
}
else {
    var code = ch.charCodeAt(0);

    if (code >= 48 && code <= 57) {
        alert("The input is a NUMBER.");
    }
    else if (code >= 65 && code <= 90) {
        alert("The input is an UPPERCASE LETTER.");
    }
    else if (code >= 97 && code <= 122) {
        alert("The input is a LOWERCASE LETTER.");
    }
    else {
        alert("The input is neither a number nor a letter.");
    }
}

// 2
var num1 = +prompt("enter any number:")
var num2 = +prompt("Enter another number:")
if ((typeof num1 == "number") && (typeof num2 == "number")) {
    if (num1 > num2) {
        alert(`${num1} is greater.`)
    }
    else if (num1 < num2) {
        alert(`${num2} is greater`)
    }
    else if (num1 == num2) {
        alert(`both numbers are equal`)
    }
}else{
    alert('please enter only number/integer')
}
//3
var num = +prompt("Enter any number:")
if(num > 0){
    alert("The Number is positive")
}
else if ( num < 0){
    alert("The number is negative")
}
else if (num == 0){
    alert("It is zero")
}
//4
var char = prompt("Enter any character")
if (char.length == 1){
    if((char == "a")||(char == "e")||(char == "i")||(char == "o")||(char == "u")){
        alert("It is a vowel(true)");
    }else{
        alert("Its not a vowel(false)")
    }
}
else{
    alert("please Enter only single character")
}
//5
var pass = "username$_#9847398";
var user_pass = prompt("Enter your password:")
if( pass == user_pass){
    alert("Correct! The password you entered matches the original password.")
}
else{
    alert("Invalide Password")
}
//6
var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
}
else{
    greeting = "Good evening";
}
//7
var time = +prompt("enter your time within 24 hours")
if (time == "00"){
    alert("its 12am")
}
else if (time == "01"){
    alert("its 1am")
}
else if (time == "02"){
    alert("its 2am")
}
else if (time == "03"){
    alert("its 3am")
}
else if (time == "04"){
    alert("its 4am")
}
else if (time == "05"){
    alert("its 5am")
}
else if (time == "06"){
    alert("its 6am")
}
else if (time == "07"){
    alert("its 7am")
}
else if (time == "08"){
    alert("its 8am")
}
else if (time == "09"){
    alert("its 9am")
}
else if (time == "10"){
    alert("its 10am")
}
else if (time == "11"){
    alert("its 11am")
}
else if (time == "12"){
    alert("its 12am")
}
else if (time == "13"){
    alert("its 1pm")
}
else if (time == "14"){
    alert("its 2pm")
}
else if (time == "15"){
    alert("its 3pm")
}
else if (time == "16"){
    alert("its 4pm")
}
else if (time == "17"){
    alert("its 5pm")
}
else if (time == "18"){
    alert("its 6pm")
}
else if (time == "19"){
    alert("its 7pm")
}
else if (time == "20"){
    alert("its 8pm")
}
else if (time == "21"){
    alert("its 9pm")
}
else if (time == "22"){
    alert("its 10pm")
}
else if (time == "23"){
    alert("its 11pm")
}
else if (time == "24"){
    alert("its 12am")
}
// 8
var time = prompt("enter time")
if(time >= "0000" && time < "1200"){
    alert("Good morning!")
}
else if(time >= "1200" && time < "1700"){
    alert("Good afternoon!")
}
else if(time >= "1700" && time < "2100"){
    alert("Good Evening!")
}
else if(time >= "2100" && time < "2359"){
    alert("Good night!")
}
