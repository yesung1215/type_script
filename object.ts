// 설명형 문법
const explicitObject:{
  attr1: number,
  attr2: string,
  attr3: () => boolean, // 함수의 선언 타입이 boolean
  attr4: string[]
} = {
  attr1: 123.123,
  attr2: "boolean",
  attr3: () => {return 10 < 11},
  attr4: ['a', 'b', 'c', 'd'],
}

// key로 사용할 수 있는 방법

type ExampleIndex = "a" | "b" | "c" 

const limitedSigObject:{[k in ExampleIndex]?: number} = {
  "a": 10,
  "b": 20,
  "c": 30,
}

// 실습
// 확장형 문법
// 유저의 타입 붙이기
const user: {
  id: number,
  name: string,
  username: string,
  email: string,
  address: {
    street: string,
    city: string,
    zipcode: number,
    geo:{
      lat: number,
      func: () => number[]
    }
  }
} = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  address: {
      street: "Kulas Light",
      city: "Gwenborough",
      zipcode: 92998-3874,
      geo: {
          lat: -37.3159,
          func: () => { return [1,2,3] }
      }
  }
}
