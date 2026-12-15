// 1. any 값을 받는 함수 handleValue: 바로 toFixed(2)를 불러보기
// 2. unknown 값을 받는 함수 handleSafeValue: 바로 toFixed(2)를 불러보고 에러 확인
// 3. handleSafeValue 안에서 typeof로 number인지 검사한 뒤 toFixed(2) 출력하기
const handleValue = (value: any) => {
  console.log(value.toFixed?.(2));
};

const handleSafeValue = (value: unknown) => {
  if (typeof value === "number") {
    console.log(value.toFixed(2));
  } else {
    console.log("숫자가 아닙니다.");
  }
};

handleValue("5");
handleSafeValue("5");
