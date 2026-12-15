// 1. 아무 타입이나 담긴 배열(any[])을 받고, 반환값이 없는(void) 함수 printTypes 만들기
// 2. forEach로 돌면서 인덱스, 값, typeof 결과 출력하기
// 3. any[] 배열 mixed 만들기 (42, "hello", true) → printTypes(mixed) 호출
// 출력:
// Index 0: 42 (type: number)
// Index 1: hello (type: string)
// Index 2: true (type: boolean)

let mixed: any[] = [42, "hello", true];
const printTypes = (arr: any[]): void => {
  arr.forEach((item, index) => {
    console.log(`index: ${index} : ${item}(type: ${typeof item})`);
  });
};

printTypes(mixed);
