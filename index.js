const express = require('express');
const app= express();
require('dotenv').config();
const port= process.env.PORT|| 3000;

app.get("/",(req,res)=>{
  res.send("server is running")
});

app.get("/login",(req,res)=>{
  res.send("login")
});
app.get("/home",(req,res)=>{
  res.send("home")
});

app.get("/about",(req,res)=>{
  res.send("this is about page")
});



app.listen(port,()=>{
  console.log("port is lishtening");
  
})