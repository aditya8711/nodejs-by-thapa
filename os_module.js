const os = require("os");

console.log("Platform:",os.platform());
console.log("User:",os.userInfo());
console.log("Cpu architechture:",os.arch());
console.log("Free memory:",os.freemem(), "bytes");
console.log("Total memory:",os.totalmem(), "bytes");
console.log("System uptime:",os.uptime(), "seconds");
console.log("Home Directory:",os.homedir());
console.log("Host Name:",os.hostname());
console.log("Network interfaces :",os.networkInterfaces());
console.log("CPU Info:",os.cpus());
console.log("Temporary Directory :",os.tmpdir());
console.log("Operating System :",os.type());