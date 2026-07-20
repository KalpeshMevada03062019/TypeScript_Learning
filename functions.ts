console.log(`-----------Function without Parameter-----------------`)
function hello(){
    console.log(`Hello World`)
}
hello()

console.log(`-----------Function with Parameter-----------------`)
function sum(num1: number, num2: number){
    return num1 + num2
}
console.log(sum(5,10))

console.log(`-----------Optional Parameter-----------------`)
function sum1(num3: number, num4?: number){
    if(num4)
    {
        return num3 + num4
    }
    else{
        return num3
    }
}
console.log(sum1(9, 10))

console.log(`-----------Default Parameter-----------------`)
function sumDefualt(num1: number, num2: number = 10): number{
    return num1 + num2
}
console.log(sumDefualt(8))