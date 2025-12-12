"use strict";
// 설명형 문법
// 제네릭 문법을 이용한 REST API 사용 실습
// https://jsonplaceholder.typicode.com/posts
// postTitle만 콘솔에 출력하기
Object.defineProperty(exports, "__esModule", { value: true });
const getPost = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const datas = await response.json();
    return datas;
};
const getUser = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const datas = await response.json();
    return datas;
};
getUser()
    .then((users) => users.map((user) => user.phone))
    .then((phones) => phones)
    .then(console.log)
    .catch(console.log);
//# sourceMappingURL=generic-task.js.map