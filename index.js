import multiply, { theme, add, subtract } from "./utils.js";
import fs from "fs";

// const fileContent = fs.readFileSync("./data.txt", 'utf8');
fs.readFile("./data.txt", 'utf8', (err, data) => {
  console.log(err);
  console.log(data);
});

fs.writeFileSync("data2.txt", "My name is Fergal!");
fs.writeFile("data2.txt", "My name is Yiming!", (err) => {
  console.log(err);
});

setTimeout(() => {
  fs.unlinkSync("./data2.txt");
  fs.unlink("./data2.txt", (err) => {
    console.log(err);
  })
}, 2000);

const exists = fs.existsSync("./data.txt");
