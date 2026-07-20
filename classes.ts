//Class
class Employee{
    public empName: string = "";

    //Important concept contructor
    constructor(name: string){
        this.empName = name;
    }

    hello(name: string){
        console.log(`Hello ${name}`)
    }

    
}
//create object for class
let emp1 = new Employee(`Kalpesh`);
//access properties of class
console.log(emp1.empName)
emp1.hello(`Class`)

class Manager extends Employee {
    constructor(name: string){
        super(name) // super will call parent class contructor
    }
    hello(name: string){   // function with same name, then it will call from child class -- it is called method overidding as same name function in both class
        console.log(`hello from manager ${name} -- Method overridding`)
    }
    greet(){
        console.log(`Hello from Manager ${this.empName}`)
    }
}
let mng = new Manager('Manager')
console.log(mng.empName);
mng.hello('Child Class'); // access method from parent class using inheritance.
mng.greet();
 