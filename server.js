const express=require("express");
const dotenv=require("dotenv");
const cors=require("cors");
const { Route } = require("react-router-dom");
 dotenv.config();
 const app=express();
 app.use(express.json());
 app.use(cors());
 const PORT=process.env.PORT || 5000;
 app.get("/",(req,res)=>{
    res.send("Hello World");
 });
 app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`) });
