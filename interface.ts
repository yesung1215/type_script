// 인터페이스를 사용하는 이유
// 오브젝트 선언 시 프로퍼티스가 많아지고 가독성이 떨어질 수 있다.
// 그래서 가독성을 높이기 위해 사용하는 것이 인터페이스 타입이다.
export interface Animal {
  species: string;
  canSpeak: boolean;
  numberOfLegs?: number;
}

const myAnimal:Animal = {
  species: "포유류",
  canSpeak: true,
  numberOfLegs: 2
} 

// Mammal
interface Mammal extends Animal {
  species: string;
  canSpeak: boolean;
  numberOfLegs: number;
  age: number;
}

const myHuman:Mammal = {
  age: 27,
  species: "사람",
  canSpeak: true,
  numberOfLegs: 5
}

// TypeAlias
type AnimalAlias = Animal;

// Fixed Value
interface Machine {
  powerlevel: number;
  material: "metal" | "plastic"
}

const myMachine:Machine= {
  powerlevel: 10,
  material: "plastic"
}

// Union Type
// &, |
// &: 모든 타입의 속성을 합치고 싶을 때 사용한다.
type MyUnionType = Animal & Machine & Mammal;
const MyUnion1:MyUnionType = {
  species: "인조인간",
  age: 20,
  canSpeak: false,
  material: "plastic",
  numberOfLegs: 10,
  powerlevel: 10,
}

// |
type MyUnionType2 = Animal | Machine | Mammal;
// |: 세가지 타입을 유동적으로 바꿀 수 있으며, 세 가지 중 한가지 타입을 무조건 만족해야 한다.
const MyUnion2:MyUnionType2 = {
  species: "동물",
  age: 20,
  canSpeak: false,
  material: "plastic"
}

function unionFunc(num:string | number):string | number{
  return num
}