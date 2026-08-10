const express  = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

// GET Route
app.get("/gethello",(req,res)=>{
  res.send("Hello NodeJS!!");
});

//Start Server 
app.listen(port,()=>{
  console.log(`Server is running at http://localhost:${port}`);
})