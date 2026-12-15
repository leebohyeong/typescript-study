// 1. 숫자 enum Color 만들기: Red=0, Green=1, Blue=2
// 2. 값 1로 이름을 거꾸로 찾아(역참조) string 변수 colorName에 담기
// 3. colorName 출력하기
// 출력: Green

enum Color {
  Red = 0,
  Green = 1,
  Blue = 2,
}

let colorName: string = Color[1];

console.log(colorName);
