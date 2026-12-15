// 1. 이름(string)을 받아 인사만 출력하는(void) 함수 greetUser 만들기
// 2. greetUser("Alice") 호출하기
// 출력: Hello, Alice!

const greetUser = (name: string): void => {
  console.log(`Hello, ${name}`);
};

greetUser("Alice");

// 1. 문자열 배열을 받고 반환값이 없는(void) 함수 printFruits 만들기
// 2. forEach로 과일마다 "🍎 과일이름" 출력하기
// 3. ["사과", "바나나", "오렌지"]로 호출하기

const printFruits = (fruits: string[]): void => {
  fruits.forEach((fruit) => {
    console.log(` 🍎 ${fruit}`);
  });
};
printFruits(["사과", "바나나", "오렌지"]);
