const fs = require('fs');


const fileName= "test.txt";
const writefile = fs.readFileSync(fileName, "This is the initial Data ","utf-8");
console.log(writefile);
