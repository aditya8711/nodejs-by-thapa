const fs = require('fs');
const path = require('path');
const fileName = "test.txt";
const filePath = path.join(__dirname, fileName)

// // Write into file
// fs.writeFileSync(filePath, "This is the initial Data, updated", "utf-8");

// // Read from file
// const readData = fs.readFileSync(filePath, "utf-8");

// console.log("File ka content:", readData  );

// const appendFile = fs.appendFileSync(
// filePath,
// "\n This is the updated data  ",
// "utf-8"


// );
// console.log(appendFile);

// const fileDelete = fs.unlinkSync(filePath);
// console.log(fileDelete)

// ye command bnayi hui file ko delete krne ke kaam ayega 


const newUpdatedFileName = "updateTest.txt";
const newFilePath = path.join(__dirname , newUpdatedFileName)
const renameFile = fs.renameSync(filePath, newFilePath);
console.log(renameFile)