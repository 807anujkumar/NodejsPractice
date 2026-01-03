const express=require("express")
const app =express()

const product=[
    {
        name:"anuj",
        id:24
    },
    {
        name:"nitish",
        id:22
    },
    {
        name:"praveen",
        id:21
    },
    {
        name:"alok",
        id:20
    }
]
 

app.get('/',(req,res)=>{
    if(req.url=='/'){
        res.send("you are at home page ")
    }

})
app.get("/product",(req,res)=>{
    
res.send(product)
})
app.get("/product/:productId",(req,res)=>{
    console.log("req.params", req.params);
    const userid=parseInt(req.params.productId)
    console.log(userid)
  const oneproduct= product.find((prd)=>prd.id===userid)
  console.log(oneproduct)
    if(!oneproduct){
        res.send("this is product is not availble")
    }
    else{
  res.send(oneproduct.name)
    }
})
const port=300;
app.listen(port,(err)=>{
    if(err){
        console.log("thi is errro:",err)

    }
    console.log("serevr is satrt:",port)
})