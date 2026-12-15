// 1. enum Direction 만들기: Up, Down, Left, Right (Up만 1로 시작)
// 2. Direction 타입 변수 dir에 Direction.Up 넣기
// 3. dir 출력하기 → Down, Left, Right도 출력해서 자동 증가 확인
// 출력: 1

enum Direction {
  Up = 1,
  Down,
  Left,
  Right,
}

let dir: Direction = Direction.Down;

console.log(dir);
