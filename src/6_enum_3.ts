// 1. enum Role 만들기: Admin, User, Guest
// 2. Role을 받아 대시보드 접근 가능 여부(boolean)를 돌려주는 함수 canAccessDashboard 만들기
// 3. Admin 또는 User면 true
// 4. Role.Admin, Role.Guest로 호출해서 출력하기
// 출력: true
// 출력: false

enum Role {
  Admin = "Admin",
  User = "User",
  Guest = "Guest",
}

const canAccessDashboard = (role: Role): boolean => {
  return role === Role.Admin || role === Role.User ? true : false;
};

console.log(canAccessDashboard(Role.Guest));
