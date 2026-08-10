const fs = require("fs");

// writeFileSync()
fs.writeFileSync("sample.txt","hello wolrd");
console.log(fs.readFileSync("sample.txt","utf8"));

// appendFileSync()
fs.appendFileSync("sample.txt","\nwelcome to node.js");
console.log(fs.readFileSync("sample.txt","utf8"));

// copyFileSync()
fs.copyFileSync("sample.txt","copy.txt");
console.log("File copied successfully.");

// exitsSync()
console.log("Does copy.txt exixst?");
fs.existsSync("copy.txt");

// renameSync()
fs.renameSync("copy.txt","newCopy.txt");
console.log("File renamed successfully");

// readdirSync()
console.log("File in current directory:");
console.log(fs.readdirSync("."));

// statSync()
console.log("File Information");
console.log(fs.statSync("sample.txt"));


// unlinkSync()
fs.unlinkSync("newCopy.txt");
console.log("new copy deleted successfully.");
