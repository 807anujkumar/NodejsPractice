const { start } = require("repl")

function delay(time){
    return new Promise((resolve, reject) => {
        setTimeout(resolve,time)
        
    })
}
console.log("satarting from here")
delay(3000).then(()=>{
console.log("wating for 3s")
})
function divn(num1,num2){
    return new Promise((resolve, reject) => {
        if(num2==0){
            reject("this is not valid number")
        }
        else{
            resolve(num1/num2)
        }
    })
}

divn(10,0).then((result)=>{
    console.log(result)
}).catch((err)=>{
    console.log(err)
})