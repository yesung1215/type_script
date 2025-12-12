"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myAnimal = {
    species: "포유류",
    canSpeak: true,
    numberOfLegs: 2
};
const myHuman = {
    age: 27,
    species: "사람",
    canSpeak: true,
    numberOfLegs: 5
};
const myMachine = {
    powerlevel: 10,
    material: "plastic"
};
const MyUnion1 = {
    species: "인조인간",
    age: 20,
    canSpeak: false,
    material: "plastic",
    numberOfLegs: 10,
    powerlevel: 10,
};
// |: 세가지 타입을 유동적으로 바꿀 수 있으며, 세 가지 중 한가지 타입을 무조건 만족해야 한다.
const MyUnion2 = {
    species: "동물",
    age: 20,
    canSpeak: false,
    material: "plastic"
};
function unionFunc(num) {
    return num;
}
//# sourceMappingURL=interface.js.map