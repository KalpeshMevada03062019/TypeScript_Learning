"use strict";
//Class
class Employee {
    empName = "";
    //Important concept contructor
    constructor(name) {
        this.empName = name;
    }
    hello(name) {
        console.log(`Hello ${name}`);
    }
}
//create object for class
let emp1 = new Employee(`Kalpesh`);
//access properties of class
console.log(emp1.empName);
emp1.hello(`Class`);
class Manager extends Employee {
    constructor(name) {
        super(name); // super will call parent class contructor
    }
    hello(name) {
        console.log(`hello from manager ${name} -- Method overridding`);
    }
    greet() {
        console.log(`Hello from Manager ${this.empName}`);
    }
}
let mng = new Manager('Manager');
console.log(mng.empName);
mng.hello('Child Class'); // access method from parent class using inheritance.
mng.greet();
