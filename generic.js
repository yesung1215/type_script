"use strict";
// 제네릭이란?
// const anyText = (text:any) => {
//   return text
// }
Object.defineProperty(exports, "__esModule", { value: true });
// anyText(10)
// anyText("")
// anyText(false)
function genericText(value) {
    console.log(value);
    return value;
}
genericText("10");
genericText(true);
genericText(10);
function genericText2(value) {
    // 타입 가드
    if (typeof value === "string") {
        console.log(value.length);
    }
    return value;
}
genericText2("a");
genericText2(false);
const myFunc2 = (value) => {
    return value;
};
const myValue = myFunc2;
const myValue2 = myFunc2("a");
// 키로 제한 
const getProductItems = (item) => {
    return item;
};
getProductItems("name");
const getProductItems2 = (item) => {
    return item;
};
const myItem = {
    name: "배승원 모자",
    price: 10,
    stock: 1
};
const myItem2 = {
    productName: "배승원 모자",
};
getProductItems2(myItem);
getProductItems2(myItem2);
//# sourceMappingURL=generic.js.map