const http=require("http")

const server= http.createServer((req,res)=>{
    const url=req.url
    if(url=="/"){
        console.log("this is home page")
        res.writeHead(200,{"Content-Type":"text/plain"})
        res.end("hello thios you home page")
    }
     else if(url=="/login"){
        console.log("this is the login page")
        res.writeHead(200,{"Content-Type":"text/plain"})
res.end("this is teh login page")
    }
else if(url=="/sign"){
        console.log("this is the sign page")
        res.writeHead(200,{"Content-Type":"text/plain"})
res.end("this is teh sign page")
    }
    else{
        res.writeHead(404,{"Content-Type":"text/plain"})
        res.end("page not fond  palese add login thig")
    }
    
})
const port=31200
server.listen(port,(err)=>{
    if(err){
        console.log("this si error occur",err)

    }
    else{
        console.log(`server is runing on :${port}`)
    }

})