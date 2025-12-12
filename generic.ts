// 제네릭이란?
// const anyText = (text:any) => {
//   return text
// }

// anyText(10)
// anyText("")
// anyText(false)

function genericText<T>(value:T):T{
  console.log(value)
  return value
}

genericText<string>("10")
genericText<boolean>(true)
genericText<number>(10)


function genericText2<T>(value:T):T{
  // 타입 가드
  if(typeof value === "string"){
    console.log(value.length)
  }
  return value
}

genericText2<string>("a")
genericText2<boolean>(false)

// 인터페이스 + 제네릭
interface GenericType {
  <T>(text: T):T
}

const myFunc2 = <T>(value:T): T => {
  return value
}

const myValue:GenericType = myFunc2;
const myValue2:string = myFunc2<string>("a");


// 제네릭으로 들어온 타입을 정의한 key타입으로 지정
interface ProductItems {
  name: string;
  price: number;
  stock: number;
}

// 키로 제한 
const getProductItems = <T extends keyof ProductItems>(item:T):T => {
  return item
}

getProductItems("name")

const getProductItems2 = <T extends ProductItems | ProductItems2>(item:T):T => {
  return item
}

interface ProductItems2 {
  productName: string;
}

const myItem:ProductItems = {
  name : "배승원 모자",
  price: 10,
  stock: 1
}

const myItem2:ProductItems2 = {
  productName : "배승원 모자",
}

getProductItems2(myItem)
getProductItems2(myItem2)