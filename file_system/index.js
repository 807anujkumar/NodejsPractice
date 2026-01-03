const path= require("path")
const fs=require("fs");
const { isUtf8 } = require("buffer");
const { floor } = require("lodash");

// const path = require("path");

// const daatfolder=path.join(__dirname,"data")
// if(!fs.existsSync(daatfolder)){
//     fs.mkdirSync(daatfolder)
    
//   console.log("data folder created",daatfolder);
// }
// else{
// console.log("alreday extist")
// }
// const folder=path.join(daatfolder,"asynch.txt");
// fs.writeFileSync(folder,"HI 'am anuj kumar")

// fs.appendFileSync(folder,"\h ai thin jhdxvshx")
//  const textred=fs.readFileSync(folder,"Utf8")
//  console.log(textred)
// same  thing need to do with asynch 


const datafolder= path.join(__dirname,"data")
if(!fs.existsSync(datafolder)){
    fs.makdir(datafolder)
    console.log(datafolder)
}
else{
    console.log("it is alreday create")

}
const asynch_folderpath=path.join(datafolder,"async.txt")


fs.writeFile(asynch_folderpath, "i'm anuj kumar from nath chapra", (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Your file is created and saved successfully");
});


fs.readFile(asynch_folderpath,"utf8",(err,etxt)=>{
    if(err){
        console.log(err)
        return
    }
    else{
        console.log("not nay type of errr")
    }
    console.log(etxt)

})
// console.log(testasy)
fs.appendFile(asynch_folderpath,"\n my name is nujkumar",(err)=>{
    if(err)
    {
        console.log(err)
    }

})
testasy=fs.readFile(asynch_folderpath,(err)=>{
    if(err)
    {
        console.log(err)
        return
    }})
console.log(testasy)