export
let num: number = 10;
let name: string = "Hello TypeScript"
let isChecked: boolean = true
let u: undefined = undefined
let n: null = null

let y; //variable has not assigned any value is undefined
console.log(y)
console.log(`Number is ${num}`)
console.log(name)
console.log(isChecked)
console.log(u)
console.log(n)

// Type of Variable 2
//1. Array
console.log('---------Array-------------')
let list1: number[] = [1,2,3,4,5]
let list2: Array<number> =  [1,2,3,4,5]
console.log(list1[1])
console.log(list2[0])

//2. Tuple
console.log('---------Tuple-------------')
let tup1: [number, string]
tup1 = [10, 'Hello']
console.log(tup1[0]);
console.log(tup1[1].substring(1)) //accesseing

//3. Enum
console.log('---------Enum-------------')
enum color {Red,Green=7,Yellow}
let c: color = color.Green;
console.log(`The value of c is: ${c}`);
console.log(c);
let color1: string = color[7];
console.log(color1)

//4. Uknown
console.log('---------Uknown-------------')
let ukn: unknown = 4
let undefinedValue: unknown
ukn = `Hello`
console.log(ukn)
console.log(undefinedValue)

//5. Any
console.log('---------Any-------------')
let anyVal: any
anyVal = 10
console.log(anyVal)
anyVal = `TypeScript`
console.log(anyVal)
anyVal = true
console.log(anyVal)

//6. Void
console.log('---------Void-------------')
function warnUser(): void{
    console.log(`This is warning message`)
}
warnUser()

//6. Union Type
console.log('---------Union Type-------------')
let unionType: number | string | boolean
unionType = 10
console.log(unionType)
unionType = `UnionType`
console.log(unionType)
unionType = true
console.log(unionType)