"use strict";
// enum이란?
// 상수를 모아놓은 형태이며 값에 의미를 부여하고,
//  오타를 방지하기 위해 사용한다.
// 기본적으로 0부터 시작하며 인덱스는 1씩 증가한다.
Object.defineProperty(exports, "__esModule", { value: true });
// 타입 이외에는 사용하지 않기위해 (열거)
// 고유한 값의 이름을 부여하기 위해
// 값이 바뀌면 안됨
// enum은 인덱스 값을 변경할 수 있으므로,
// 문자열 값으로 등록해서 사용하는 것이 좋다.
var BasicDirection;
(function (BasicDirection) {
    BasicDirection["UP"] = "UP";
    BasicDirection["DOWN"] = "DOWN";
    BasicDirection["LEFT"] = "LEFT";
    BasicDirection["RIGHT"] = "RIGHT"; // 11
})(BasicDirection || (BasicDirection = {}));
console.log(BasicDirection.UP);
console.log(BasicDirection.DOWN);
console.log(BasicDirection.LEFT);
console.log(BasicDirection.RIGHT);
//# sourceMappingURL=enums.js.map