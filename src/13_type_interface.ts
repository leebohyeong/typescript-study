// 1. type으로 User 만들기 (name: string, age: number)
// 2. interface로 같은 모양의 User 만들기
// (같은 파일에 둘 다 쓰면 이름이 겹치니 하나씩 써 보세요)

// type User = {
//   name: string;
//   age: number;
// };

// interface User {
//   name: string;
//   age: number;
// }

// interface Animal {
//   name: string;
// }

// interface Dog extends Animal {
//   breed: string;
// }

// const dog: Dog = {
//   name: "bibi",
//   breed: "진돗개",
// };

// type Animal = {
//   name: string;
// };

// type Dog = Animal & { breed: string };

//interface은 같은 이름으로 재선언 가능
// interface User {
//   name: string;
// }
// interface User {
//   age: number;
// }

// const user1: User = {
//   name: "Alice",
//   age: 20,
// };

//type은 같은이름으로 재선언 불가
// type User = {
//   name: string;
// };

// type User = {
//   age: number;
// };


type ID = string | number;
// interface ID = string | number; //오류

type Point = [number, number]