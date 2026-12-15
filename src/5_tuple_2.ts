// 1. [string, number] 튜플을 돌려주는 화살표 함수 getPersonInfo 만들기 ("Bob", 30)
// 2. 함수 결과를 튜플 타입 변수 person에 담기
// 3. person[0], person[1]로 이름과 나이 출력하기
// 출력: Name :Bob, Age:30

const getPersonInfo = (): [string, number] => {
  return ["Bob", 30];
};

let person: [string, number] = getPersonInfo();

console.log(`Name: ${person[0]}, Age: ${person[1]}`);
