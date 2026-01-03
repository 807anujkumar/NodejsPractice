const fs=require("fs")
const path = require("path")
const pathread=path.join(__dirname,"input.txt")
fs.readFile(pathread,"utf8",(err,data)=>{
    if(err){
        console.log(err)
    }
    console.log(data)
    const modify=data.toUpperCase()
    const outputfile=path.join(__dirname,"output.txt")
     fs.writeFile(outputfile,modify,(err)=>{
if(err){
    console.log(err)
}
// console.log(data)
 fs.readFile(outputfile,"utf8",(err,data)=>{
    if(err){
        console.log(err)

    }
    console.log(data)
 })
     })

})