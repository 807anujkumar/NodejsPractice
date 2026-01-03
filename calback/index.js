const path=require("path")
const fs=require("fs")
const { error } = require("console")

function persion(name,calbackfn){
    console.log(`thi si my name:${name}`)
calbackfn("nath chapra")

}
function addres(vil){
console.log(`this is the my vill name:${vil}`)
}
persion("anuj",addres)
const filepath= path.join(__dirname,"input.txt")
fs.writeFile(filepath,"HI my name is anujkumar from mgic software",(error)=>{
    if(error){
        console.log("this is the errr")
    }
    else{
        console.log("syccefuly write everthing")
    }
})
