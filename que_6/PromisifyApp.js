const fs= require('fs');
const util = require('util');

// Promisify fs.unlink()
const unlinkFile = util.promisify(fs.unlink);

// call the promisified  function
unlinkFile("sample.txt")
  .then(()=>{
    console.log("File deleted successfully");
  })
  .catch((err)=>{
    console.log("Error:",err.message);
  });