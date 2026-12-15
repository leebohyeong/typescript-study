// 1. 문자열 enum Status 만들기: Pending="PENDING", Approved="APPROVED", Rejected="REJECTED"
// 2. Status를 받아 안내 문장(string)을 돌려주는 화살표 함수 getStatusMessage 만들기
// 3. switch로 상태마다 "대기중입니다." / "승인되었습니다." / "거절되었습니다." return
// 4. getStatusMessage(Status.Pending) 출력하기
// 출력: 대기중입니다.

enum Status {
  Pending = "PENDING",
  Approved = "APPROVED",
  Rejected = "REJECTED",
}

const getStatusMessage = (status: Status): string => {
  switch (status) {
    case Status.Pending:
      return "대기중입니다.";
    case Status.Approved:
      return "승인되었습니다.";
    case Status.Rejected:
      return "거절되었습니다.";
  }
};

console.log(getStatusMessage(Status.Approved));
