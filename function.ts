// // 함축형 
// function implicitReturnFunc(){
//   return 1234;
// }
// implicitReturnFunc() // number

// const implicitReturnFunc2 = () => {
//   return "some value"
// }
// implicitReturnFunc2() // string

// // 설명형 문법
// // () => boolean
// function explicitRetrunFunc():boolean {
//   return false
// }

// explicitRetrunFunc() // boolean

// // () => string
// const explicitRetrunFunc2 = ():string => {
//   return "some string"
// }

// explicitRetrunFunc2() //string

// // () => void 
// const explicitRetrunFunc3 = () => {
//   console.log("test")
// }

// explicitRetrunFunc3() // void

// 매개변수
function funcWithParams(x:number, y:number, z:number):string{
  return (x + y + z).toFixed()
}
console.log(funcWithParams(5, 3, 7))

const funcWithParams2 = (lastName:string, firstName:string):string => {
  return lastName + firstName
}

let fullName:string = funcWithParams2("홍", "길동");
console.log(fullName)

const funcWithOptional = (x:number, y?:number, z?:number):number => {
  if(y === undefined){
    return x
  }

  if(z === undefined){
    return x + y
  }

  return x + y + z
}

console.log(funcWithOptional(3))
console.log(funcWithOptional(3, 4))
console.log(funcWithOptional(3, 4, 5))

// 가변 매개변수(Rest parameter)
const funcWithParams3 = (...numbers:number[]) => {
  let total = 0
  for(let number of numbers){
    total += number
  }
  return total
} 

console.log(funcWithParams3(10, 20, 30, 40, 50))
