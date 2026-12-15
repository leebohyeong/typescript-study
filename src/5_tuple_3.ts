// 1. [string, number] 튜플 변수 product 만들기 ("Keyboard", 45000)
// 2. 구조 분해 할당으로 productName, price 꺼내기
// 3. 두 값 출력하기
// 출력: 상품명: Keyboard, 가격: 45000

let product: [string, number] = ["Keyboard", 450000];

const [name, price] = product;

console.log(`상품명: ${name}, 가격: ${price}`);

// 1. [string, number, string] 튜플을 매개변수로 받는 함수 displayUserInfo 만들기 (반환 void)
// 2. 함수 안에서 이름, 나이, 직업 출력하기
// 3. 튜플 변수 userInfo 만들기 ("Jane", 28, "디자이너") → 함수 호출
// 출력: 이름:Jane ,나이:28, 직업: 디자이너
const displayUserInfo = (user: [string, number, string]): void => {
  console.log(`이름: ${user[0]}, 나이: ${user[1]}, 직업: ${user[2]}`);
};

let userInfo: [string, number, string] = ["Jane", 28, "디자이너"];

displayUserInfo(userInfo);
