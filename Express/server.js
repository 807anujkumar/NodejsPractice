const express=require("express")
const app =express()

app.get('/',(req,res)=>{
    if(req.url=='/'){
        res.send("you are at home page ")
    }

})
const port=300;
app.listen(port,(err)=>{
    if(err){
        console.log("thi is errro:",err)

    }
    console.log("serevr is satrt:",port)
})