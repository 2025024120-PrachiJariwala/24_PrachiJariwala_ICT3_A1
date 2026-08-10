// Current Directory
console.log("Current Directory:",__dirname);

// Current Fie
console.log("Current File:",__filename);

// Node Version
console.log("Node Version:",process.version);

// Operating System
console.log("Operating System:",process.platform);

// process obj with commandline args
console.log("\nCommand-line Arguments:")
process.argv.slice(2).forEach((arg,index)=>{
  console.log(`Argument ${index+1}:${arg}`);
});

setTimeout(()=>{
  console.log("\nProgram Finished!");
});