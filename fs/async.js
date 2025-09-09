// async tareeke se fs module ko dekhenge ki kaise hum read  write and rename and delete karnege file ko with the help of callback 

const fs = require('fs');
const path = require('path');
const fileName = "async2.txt";
const filePath = path.join(__dirname,fileName)


fs.readFile(filePath,"utf-8",
    (err,data)=>{

if(err) console.error(err);
else  console.log(data);

})