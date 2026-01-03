const express= require("express")
const app=express()
const port=3200;

app.get('/',(req,res)=>{
    res.send('HI dost your at home page')
})
app.get("/about",(req,res)=>{
    res.send("hi dot you are at about page")

})
app.listen(port,(err)=>{
if(err){
    console.log(err)
}
console.log("server i start",port)
})