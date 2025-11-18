// 1
var a = 1, b = 2, c = 3;
//2
// legal variables
var number = 12;
var _num = 14;
var $num = 35;
var num12 = 1;
var $Num_11 = 45;
// illegal variables
/*
var %number = 12;
var 12number = 13;
var num ber = 324 ;
var a+b = 13;
var let = 34;
*/
//3
var num = "number";
var lett = "letter";
var cas = "Sensitive";
var js = "keywords";

document.write(`<h2><b> Rules for naming JS variables</b></h2><br>`);
document.write(
    `Variables name can only contain ${num}, $, and _. for Ex: $my_1stVariable <br>`
);
document.write(
    `Variable must begin with a ${lett}, $ or _. For Ex: $name, _name or name <br>`
);
document.write(
    `Variables name are Case ${cas} <br>`
);
document.write(
    `Variables name shouldn't be JS ${js}`
)

