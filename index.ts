// 함축형 문법(implicit type assertion)
// 값을 통해 타입을 알려준다.
let strImpl = "string value" // string
let numImpl = 0.7 // number
let boolImpl = false // boolean
let arrayImpl = [1, 2, 3, 4] // number[]

// 설명형 문법(explicit type assertion)
let strExpl:string = "string value"
let numExpl:number = 10
let boolExpl:boolean = false
let arrayExpl:number[] = [10, 20, 30]

console.log(strExpl)