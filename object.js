"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 설명형 문법
const explicitObject = {
    attr1: 123.123,
    attr2: "boolean",
    attr3: () => { return 10 < 11; },
    attr4: ['a', 'b', 'c', 'd'],
};
const limitedSigObject = {
    "a": 10,
    "b": 20,
    "c": 30,
};
// 실습
// 확장형 문법
// 유저의 타입 붙이기
const user = {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
        street: "Kulas Light",
        city: "Gwenborough",
        zipcode: 92998 - 3874,
        geo: {
            lat: -37.3159,
            func: () => { return [1, 2, 3]; }
        }
    }
};
//# sourceMappingURL=object.js.map