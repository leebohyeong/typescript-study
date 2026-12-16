let score = 90;
const title = "TS";
let menus = ["김밥", "라면"];

const user = {
  name: "alice",
  level: 3,
};

function add(a: number, b: number) {
  return a + b;
}

const total = add(1, 2);

const uppper = menus.map((menu) => menu.toUpperCase());
