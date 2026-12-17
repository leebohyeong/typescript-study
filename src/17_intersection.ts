type Person = { name: string };
type Employee = { employeeId: number };

type Staff = Person & Employee;

const worker: Staff = {
  name: "Alice",
  employeeId: 1,
};
// console.log(worker)
//--

interface Car {
  brand: string;
}

interface Electric {
  battery: number;
}

type ElectricCar = Car & Electric;

const myCar: ElectricCar = {
  brand: "Hyundai",
  battery: 85,
};
// console.log(myCar)
