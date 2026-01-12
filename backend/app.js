const  express=require('express')
const app = express();
PORT= 3000;
const{connectToDb}=require('./models/connect')

require('dotenv').config()
const mongourl = process.env.MONGOODB_URL
connectToDb(mongourl).then(()=>{
    console.log("Db connected")
})

app.use(express.json);
const urlRoute=require('./routes/url')

app.get("/",(req,res)=>{
    res.send("hi there")
})

app.use("/url",urlRoute);


app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT} succesfully`)
});







