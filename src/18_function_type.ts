function greet(name: string, title?: string): string {
  return title ? `${title} ${name}님` : `${name}님`;
}

console.log(greet("지민"));
console.log(greet("지민", "팀장"));
//--

function order(menu: string, count = 1): string {
  return `${menu} ${count}잔`;
}

console.log(order("아메리카노", 3));
//--

function sum(...nums: number[]): number {
  return nums.reduce((sum, idx) => sum + idx, 0);
}

console.log(sum(1, 2, 3, 4));
//--

type Calc = (a: number, b: number) => number;

const puls: Calc = (a, b) => a + b;
const minus: Calc = (a, b) => a - b;

function run(a: number, b: number, fn: Calc): number {
  return fn(a, b);
}

console.log(run(10, 3, puls));
console.log(run(10, 3, minus));
