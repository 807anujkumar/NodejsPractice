async function delay(time) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve,time)
    })
    
}

async function printname(name){
     await delay(2000)
    console.log(name)
}
async function divn(num1,num2) {
      if(num2==0){
            return ("this is not valid number")
        }
        else{
            return (num1/num2)
        }
    
}
async function mainfn(){
    await delay(2000)
 await printname("anujkiumar")
   console.log(await divn(10,10))
   

}
mainfn()