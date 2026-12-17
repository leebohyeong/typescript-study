import { time } from "node:console";

type Logger = {
  log: () => void;
};

type Timestamp = {
  time: Date;
};

const printLog = (item: Logger & Timestamp) => {
  item.log();
  console.log(item.time.toLocaleDateString());
};

printLog({
  log: () => console.log("Logging..."),
  time: new Date(),
});
