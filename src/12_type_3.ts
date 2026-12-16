type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keybord", price: 1 },
];

const calculateTotal = (products: Product[]): number => {
  return products.reduce((sum, product) => sum + product.price, 0);
};

console.log(`Total Price: ${calculateTotal(products)}`);

type Person = { name: string };
type Account = { email: string };

// 두 타입을 조합하여 UserInfo 타입을 만드세요.
type UserInfo = Person & Account;

const info: UserInfo = {
  name: "Kim",
  email: "kim@example.com",
};
