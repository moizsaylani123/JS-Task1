var a = 10;
document.write(`Result: <br> The value of a is: ${a}<br>`);
document.write('..........................<br><br>');
a = ++a;
document.write(`The value of ++a is: ${a}<br>`);
document.write(`Now the value of a is: ${a}<br><br>`);
a = a++;
document.write(`The value of a++ is: ${a}<br>`);
document.write(`Now the value of a is: ${a}<br><br>`);
a = --a;
document.write(`The value of --a is: ${a}<br>`);
document.write(`Now the value of a is: ${a}<br><br>`);
a = a--;
document.write(`The value of a-- is: ${a}<br>`);
document.write(`Now the value of a is: ${a}<br><br>`);
//2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
// decrement and then printed >> ans=1
// pre-decrement in a minus pre-decrement in b >> ans= 1
// pre-decrement in a minus pre-decrement in b plus pre-increment in b >> ans= 2
//  pre-decrement in a minus pre-decrement in b plus pre-increment in b plus post decrement in b
document.write(`a is ${a}<br>`);
document.write(`b is ${b}<br>`);
document.write(`result is ${result}<br><br>`);
//3
var username = prompt(`Kindly, enter your name:`);
alert(`Assalamualaikum! ${username} hope you'er doing well!`);
//4 is null/empty
//5
var num = prompt(`Enter Any number`);
if(num >= 1){
    var times = prompt(`How many times do you want to generate this table`);
    if(times >= 1){
        for(var i = 1; i <= times; i++){
            document.write(
                `${num} x ${i} = ${num*i}<br>`
            );
        }
    }
    else{
        for(var i = 1; i <= 10; i++){
            document.write(
                `${num} x ${i} = ${num*i}<br>`
            );
        }
    }
}
else{
    for(var i = 1; i <= 10; i++){
            document.write(
                `${5} x ${i} = ${5*i}<br>`
            );
        }
}
//yahan se agay ka kam mujhe chatgpt se puch kar karna hay kio kay html ka table istmal hoga







