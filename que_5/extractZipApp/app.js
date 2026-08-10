const extract = require("extract-zip");

async function extractZip(){
  try{
    await extract("MyFolder.zip",{
      dir: __dirname + "/Extracted"
    });

    console.log("Zip file Extracted successfully");
  }catch(err){
    console.log("Error:",err);
  }
}

extractZip();