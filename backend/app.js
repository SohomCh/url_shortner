const express=require('express')
const app = express();
PORT= 3000;

app.get("/",(req,res)=>{
    res.send("hi there")
})


app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT} succesfully`)
});







