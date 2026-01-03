const path= require('path')
console.log("thi is filename",path.dirname(__filename))
console.log("this is the base nameof the ",path.basename(__filename))
const pathjoint=path.join("D:/user","code", "anuj.js")
console.log(pathjoint)
const resolvePath = path.resolve("user", "documents", "node", "project","anuj.js");
console.log("Resolve path:", resolvePath);
console.log("this is the resolve path extension",)
const value=path.extname(resolvePath)
const bansename=path.basename(resolvePath)
const newvalue=bansename.replace(value,"")
console.log("thi is the new value",newvalue.length)
const normalization=path.normalize("user/anuj/./doc/../alok")
console.log(normalization)