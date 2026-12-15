// 1. 문자열 배열을 받아 문자열 배열을 돌려주는 화살표 함수 filterFruits 만들기
// 2. filter + startsWith("b")로 b로 시작하는 과일만 남기기
// 3. 문자열 배열 fruitList 만들기 ("apple", "banana", "blueberry", "cherry")
// 4. 결과 출력하기
// 출력: B로 시작하는 과일: banana,blueberry

let fruits: string[] = ["apple", "banana", "cherry", "blueberry"];

const filterFruits = (fruits: string[]): string[] => {
  return fruits.filter((fruit) => fruit.startsWith("b"));
};

console.log(`B로 시작하는 과일: ${filterFruits(fruits)}`);
