// 1. any 타입 변수 data 만들기 ("Hello")
// 2. data에 숫자 42 다시 넣기
// 3. data에 true 다시 넣기 → 에러가 나는지 확인
let data: any = "Hello";
data = 42;
data = true;

// 1. any 타입 값을 받아 출력만 하는(void) 함수 printData 만들기
// 2. 문자열, 숫자, 불리언을 넣어 세 번 호출하기
const printData = (value: any): void => {
  console.log(value);
};

printData("Hello TypeScript");
printData(1234);
printData(true);

// 1. any 타입 변수 user 만들기 ({ name: "Tom" })
// 2. 없는 속성 age에 toFixed(2)를 붙여 출력해보기
// 3. 에디터에서는 에러가 안 나는지, 실행하면 어떻게 되는지 확인하기
const user: any = { name: "Tom" };
console.log(user.age.toFixed(2));
