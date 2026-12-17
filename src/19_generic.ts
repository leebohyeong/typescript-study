const isEqual = <T>(a: T, b: T): boolean => {
  return a === b;
};

console.log(isEqual<number>(5, 5));
// console.log(isEqual<number>(5, '1')) //false
// console.log(isEqual<string>("a", "a"));

//--

const getFirstElement = <T>(arr: T[]): T => {
  return arr[1];
};

const firstNum = getFirstElement([10, 20, 30]);
const firstStr = getFirstElement(["hello", "world", "type"]);

console.log(firstNum);
console.log(firstStr);
