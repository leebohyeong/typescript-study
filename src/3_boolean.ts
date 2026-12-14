let isCompleted: boolean = false;
let hasPermission: boolean = true;

console.log(`완료여부 ${isCompleted}`);
console.log(`권한여부 ${hasPermission}`);

function checkAccess(userRole: string): boolean {
  return userRole === "admin";
}

let role: string = "admin";

console.log(`승인여부: ${checkAccess(role)}`);

function isPositive(num: number): boolean {
  return num > 0;
}

let num: number = 1;

console.log(`양수 인가요? ${isPositive(num)}`);
