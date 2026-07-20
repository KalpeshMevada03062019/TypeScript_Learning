export let num = 10;
let name = "Hello TypeScript";
let isChecked = true;
let u = undefined;
let n = null;
let y; //variable has not assigned any value is undefined
console.log(y);
console.log(`Number is ${num}`);
console.log(name);
console.log(isChecked);
console.log(u);
console.log(n);
// Type of Variable 2
//1. Array
console.log('---------Array-------------');
let list1 = [1, 2, 3, 4, 5];
let list2 = [1, 2, 3, 4, 5];
console.log(list1[1]);
console.log(list2[0]);
//2. Tuple
console.log('---------Tuple-------------');
let tup1;
tup1 = [10, 'Hello'];
console.log(tup1[0]);
console.log(tup1[1].substring(1)); //accesseing
//3. Enum
console.log('---------Enum-------------');
var color;
(function (color) {
    color[color["Red"] = 0] = "Red";
    color[color["Green"] = 7] = "Green";
    color[color["Yellow"] = 8] = "Yellow";
})(color || (color = {}));
let c = color.Green;
console.log(`The value of c is: ${c}`);
console.log(c);
let color1 = color[7];
console.log(color1);
//4. Uknown
console.log('---------Uknown-------------');
let ukn = 4;
let undefinedValue;
ukn = `Hello`;
console.log(ukn);
console.log(undefinedValue);
//5. Any
console.log('---------Any-------------');
let anyVal;
anyVal = 10;
console.log(anyVal);
anyVal = `TypeScript`;
console.log(anyVal);
anyVal = true;
console.log(anyVal);
//6. Void
console.log('---------Void-------------');
function warnUser() {
    console.log(`This is warning message`);
}
warnUser();
//6. Union Type
console.log('---------Union Type-------------');
let unionType;
unionType = 10;
console.log(unionType);
unionType = `UnionType`;
console.log(unionType);
unionType = true;
console.log(unionType);
