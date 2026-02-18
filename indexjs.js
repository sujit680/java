const express = require("express");
const app = express();
app.get("/",(req,res)=> {
    res.send("index page")

})

app.get("/about",(req,res)=>{
    res.send("login page")
})
app.listen(9000,()=>{
    console.log("eserver Running at",9000);
})