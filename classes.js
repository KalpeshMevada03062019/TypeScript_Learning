"use strict";
//Class
class Employee {
    empName = "Varibale Intialize";
    hello(name) {
        console.log(`Hello ${name}`);
    }
}
//create object for class
let emp1 = new Employee();
//access properties of class
console.log(emp1.empName);
emp1.hello(`Class`);
