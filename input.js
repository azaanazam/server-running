const fs = require("fs");

const readFile = fs.readFileSyn




const fs = require('fs');

let dataa = fs.readFileSync('./input.txt', 'utf-8');

dataa = dataa.replace('azannnn', 'han g matlab kuch bhi ');

fs.writeFileSync('./hello.txt', data);


const fs = require("fs");
const readFileSync= fs.readFileSync("./input.txt", "utf-8")
console.log(readFileSync)

const fs = require('fs');
const data = fs.readFileSync('./input.txt', 'utf-8');
data = data.replace('azannnn', 'world');
fs.writeFileSync('./azan.txt', data);