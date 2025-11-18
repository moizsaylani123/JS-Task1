// 1
var a = 12, b = 18;
sum = a + b;
document.write(
    `Sum of ${a} and ${b} is ${sum} <br>`
);
//2
var difference, product, ratio, reminder;
difference = a - b;
product = a*b;
ratio = a/b;
reminder = a%b;
document.write(`Difference of ${a} and ${b} is ${difference} <br>`);
document.write(`Product of ${a} and ${b} is ${product} <br>`);
document.write(`Ratio of ${a} and ${b} is ${ratio} <br>`);
document.write(`Reminder/modulus of ${a} and ${b} is ${reminder} <br><br>`);
// 3
var my_var;
document.write(`Value after declaration is ${my_var} <br>`);
my_var = 5;
document.write(`Initial value: ${my_var} <br>`);
my_var = my_var++;
document.write(`Value after Increment is : ${my_var} <br>`);
my_var += 7;
document.write(`Value After Addition is: ${my_var}<br>`);
my_var = my_var--;
document.write(`Value after decrement is: ${my_var}<br>`);
my_var = my_var%3;
document.write(`The remainder is ${my_var}<br>`);
// 4
var ticket_price = 600;
var notickets = 5;
var total_price = ticket_price*5;
document.write(`Total cost to buy ${notickets} tickets to a movie is ${total_price}PKR <br>`);
//5
// table of any number
var tableNum = 4;
for( var i = 1; i<=10; i++){
    ans = tableNum*i;
    document.write(`${tableNum} x ${i} = ${ans} <br>`);
}
// 6 : temperature converter
var C = 40;
F = (C*9/5)+32;
document.write(`<br>${C} is ${F}`);
var F = 70;
c = (F-32)*5/9;
document.write(`<br>${F} is ${C}<br>`)
// 7
var item1 = 650;
var item2 = 100;
var shippingCharges = 100;
quantityItem1 = item1*3;
quantityItem2 = item2*7;
totalCost = quantityItem1 + quantityItem2 + shippingCharges;
document.write(`Price of item 1 is ${item1} <br>`);
document.write(`quantity of item 1 is 3 <br>`);
document.write(`price of item 2 is ${item2} <br>`);
document.write(`Quantity of item 2 is 7 <br>`);
document.write(`shipping charges ${shippingCharges} <br><br>`);
document.write(`Total Cost of your order is ${totalCost}<br><br>`);
// 8
var obt_marks, total_marks, per;
obt_marks = 980;
total_marks = 804;
per = obt_marks/total_marks*100;
document.write(`<h2> Marksheet </h2><br>`);
document.write(`Total marks: ${total_marks}<br>`);
document.write(`Marks obtained ${obt_marks}<br>`);
document.write(`Percentage: ${per}% <br><br>`);
// 9
var dollar, rupees, riyal;
dollar = 10;
riyal = 25;
dollar_rate = 104.8;
riyal_rate = 28;
// dollar >> rupees to no.of dollar multiply hoga 104.8
// riyal >> rupees to no. of riyal multiply 28
dollar_in_rupees = dollar*dollar_rate;
riyal_in_rupees = riyal*riyal_rate;
total_amount = dollar_in_rupees + riyal_in_rupees;
document.write("<h1>Currency in PKR</h2><br>");
document.write(`Total currency in PKR: ${total_amount}<br><br>`);
// 10
var p = 1;
p = ((p + 5)*10)/2;
document.write(p);
//11
var currentYear = 2016, birthYear = 1992;
age = currentYear-birthYear;
document.write(`Current Year: ${currentYear}<br>`);
document.write(`Birth Year: ${birthYear}<br>`);
document.write(`Your Age is: ${age}<br><br>`);
//12 The geometrizer
var radius = 20, pie = 22/7;
circumference = 2*(pie)*radius;
area = pie*radius**2;
document.write(`<h3>The Geometerizer</h3><br>`);
document.write(`Radius of a circle: ${radius}<br>`);
document.write(`The circumference is: ${circumference}<br>`);
document.write(`The area is: ${area}<br><br>`);
// 13
var my_fav_snack = "chocolate chip";
var my_age = 16;
var my_max_age = 63; // Baqi allah janta hay
var estimated_amount = 6;
// one year => 365.25 days awr 1 din 6 chocolaet chip to yani ((max age - current age)*365.25)*6
overall_count = ((my_max_age - my_age)*365.25)*6;
document.write(`<h3>The Life time supply Calculator</h3><br>`);
document.write(`Favourite Snake: ${my_fav_snack}<br>`);
document.write(`Current age: ${my_age}<br>`);
document.write(`Estimated Maximum Age: ${my_max_age}<br>`);
document.write(`Amount of snackes per day: ${estimated_amount}<br>`);
document.write(`You will need ${overall_count} ${my_fav_snack}(s) to last you until the rip old age of ${my_max_age} <br><br>`);
// end

