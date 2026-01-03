const express=require("express")
const app=express()

const port=3200
app.use((req,res,next)=>{
    console.log("start the midleware")
    // next()
})

app.get("/",(req,res)=>{
    res.send("my nam eis anuj kumar")
    console.log("anuj")
})
app.get("/home",(req,res)=>{
    res.send("you are at home")
    console.log("jvdhjvsad")
})


app.listen(port,()=>{
    console.log("server is start")
})