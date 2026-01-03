// const lodash=require('lodash')
const{arrayvalue}=require('./module_explor')
const path= require('path')

const array=["anuj","alok","ajit"]
 const currentfile=__filename
const neurl=path.basename(currentfile).replace(".js" ,"")


 const dir=__dirname
 console.log(`the current file name and dir name is  the ${currentfile} and ${dir} and ${neurl}`)
array.map((value)=>arrayvalue(value));