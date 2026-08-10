const express = require('express');
const app = express();
const PORT = 3000;

// Route: / google
app.get("/google",async(req,res)=>{
  try{
    // fetch Google home page
    const response = await fetch("https://www.google.com");

    // Read the response as text (HTML)
    const data = await response.text();

    //send HTML as response 
    res.send(data);
  }catch(err){
    res.status(500).send("Error:" + err.message);
  }
});


// start server
app.listen(PORT,()=>{
  console.log( `Server running at http://localhost:${PORT}`);
})