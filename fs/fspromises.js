const fs = require("fs");
const path = require("path");

const fileName = "fsPromises.txt";
const filePath = path.join(__dirname,fileName);

const file =__dirname;


// fs.promises
// .readdir(file)
// .then((data)=>console.log(data))
// .catch((err)=>console.error(err));


// Creating file in promise 
fs.promises.writeFile(filePath , 'this is the initial data ','utf-8').then(console.log("File created successfully")).catch((err)=>console.log(err));

// Read file in promise 