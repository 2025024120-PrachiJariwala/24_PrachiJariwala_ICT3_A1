const fs  = require('fs');
const archiver = require('archiver');

// create output zip file
const output = fs.createWriteStream("MyFolder.zip");

// Create achive object
const archive = archiver("zip",{
  zlib : {level :9} // Maximum compression
});

// Handle successful completion
output.on("close", ()=>{
  console.log("Zip file created successfully.");
  console.log("Total size:",archive.pointer(),"bytes");
});

// handle errors
archive.on("error",(err)=>{
  throw err;
});

// connect archive to output stream
archive.pipe(output); 

// Compress the folder 
archive.directory("MyFolder/",false);

// Finalize archive
archive.finalize();
