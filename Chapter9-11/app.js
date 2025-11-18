var city = prompt("Enter city name");
if(city == "Karachi" || city == "karachi"){
    alert("welcome to the city of lights");
}
//2
var gender = prompt("Enter your gender: ");
if( gender == "male" || gender == "Male" ){
    alert("Good morning sir");
}
else if( gender == "female" || gender == "Female"){
    alert("Good morning Ma'am");
}
else{
    alert("invalid input");
}
//3
var signal_color = prompt("Enter signal color: ");
if( signal_color == "red"){
    alert("Must stop");
}
else if(signal_color == "yellow"){
    alert("Ready to move")
}
else if(signal_color == "green"){
    alert("Move now")
}
else{
    alert(" /!\\ Invalid color is entered")
}
//4
var car_fuel = prompt("enter your car's fuel(in liters): ")
if (car_fuel <= 0.25){
    alert('Please refill the fuel in your car')
}
//5
var a = 4;
if (++a === 5){
    alert("given");
}

var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}

if (true){
alert("True");
}
if (false){
alert("False");
}

if("car" < "cat"){
alert("car is smaller than cat");
}

//6
var total = 300
var maths = 67
var physics = 86
var chemistry = 76
obt = maths + chemistry + physics;
per = obt/total*100;
document.write(`Total Marks: ${total} <br>`)
document.write(`Marks Obtained: ${obt} <br`)
document.write(`percentage: ${per}`)
if( per >= 80){
    var grade = "A-1";
    var remarks = "Exellent";
    document.write(`Grade : ${grade} <br>`)
    document.write(`Remarks: ${remarks} <br>`)
}else if( per >= 70){
    var grade = "A";
    var remarks = "Good";
    document.write(`Grade : ${grade} <br>`)
    document.write(`Remarks: ${remarks} <br>`)
}else if( per >= 60){
    var grade = "b";
    var remarks = "Needs Improvement";
    document.write(`Grade : ${grade}<br>`)
    document.write(`Remarks: ${remarks} <br>`)
}else if( per >= 50){
    var grade = "Fail";
    var remarks = "Sorry";
    document.write(`Grade : ${grade} <br>`)
    document.write(`Remarks: ${remarks} <br>`)
}
//7 Guess game
var num = 6;
var guessed = prompt('Guess any number: ')
if(guessed == num){
    alert("Bingo! Correct Answer.")
}
else if(guessed == ++num || guessed == --num){
    alert("Close Enough to the correct answer.")
}
else{
    alert("No worries try again :)")
}
//8
var num1 = prompt("enter any number:")
if(num1%3 == 0){
    alert("This number is divisible by 3")
}else{
    alert("This number is not divisible by 3")
}
//9 even and odd number
var num2 = 24;
if( num2%2 == 0){
    alert("The number is even");
}
else{
    alert("The number is odd");
}
//10
var temp = prompt("Enter your Area's temperature: ");
if( temp > 40){
    alert("Its too hot outside.")
}
else if( temp > 30){
    alert("The weather today is normal.");
}
else if(temp > 20){
    alert("Today's Weather is so cold.")
}
else if(temp > 10){
    alert("OMG! Today's weather is so cool.")
}
// 11 calcultaor
var first_num = prompt("Enter first number:");
var second_num = prompt("Enter second Number:");
var operation = prompt("Enter any operator for the operation you want(i.e: +, -, *, /, %)")
if(operation == "+"){
    var calc = (first_num + second_num)
    alert(`The sum is: ${calc}`)
}
else if(operation == "-"){
    var calc = (first_num - second_num)
    alert(`The difference is: ${calc}`)
}
else if(operation == "*"){
    var calc = (first_num * second_num)
    alert(`The product is: ${calc}`)
}
else if(operation == "/"){
    var calc = (first_num / second_num)
    alert(`The ratio is: ${calc}`)
}
else if(operation == "%"){
    var calc = (first_num % second_num)
    alert(`The reminder is: ${calc}`)
}
else{
    alert("/!\\ invalid operator or input")
}
