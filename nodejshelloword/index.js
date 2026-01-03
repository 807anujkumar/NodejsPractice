// //  const arr=[1,23,3,35]
// // let value=arr.map((value,i)=>{
// //     if(value>5){
// //     console.log("this  value is the greterthen",value)
// // return value*4
// //     }
// // else{
// //     console.log("this value is less then", value)
// //     return value*2
// // }


// // })

// // console.log(arr,value)

// const {sum, sub}=require("../nodejshelloword/calculate")
// console.log(sum(2,3))
// setTimeout(() => {
//     console.log("brack somthing for minuts")
// }, 2000);
// console.log(sub(6,7))
// from here trhsi all abut  the node js basic and nodejs  module 
// what is NMP
// npm is node  package manager

// dost ye uper  valejo code hai  apke ye jo bahut mast chal rahai hai  ab   keya hai ki mere ko kuch aur  geature add karnvane hai jaise ki avi styles.css milraha hai kar  raahia rightmast jasbe  best  bahut achha ..... mere project kuch exsesional case aaya hai ki css foler me ek se jaaday bhi .css file jisme ek styles.css hoga aur kuch .css fole ho sakte hai to es case ko handle  karne  ke liye tumhe keya karne hai kii es code  upadte  kar do sabse jitne bhi .css honge styles.css ko chhod kar sare  ko le kar style.css warp kar do last me  theek  and html me ja kar in side the head section se usko haat do jaha se call ho rahi hogai  agar  es parakr se call ho rahi ho to hata denahtml se  <link type="text/css" rel="stylesheet" href="Interactive/styles.css" />
//   <link type="text/css" rel="stylesheet" href="css/styles.css" /> inside head section  maost  imortant ye do rahega hi maalat eska jo call ho rahai higi  samjhna  ye karane hai dost baki sare logic  same  rahgene open with live server nad chakeck  remove  sare same honege


// ye jo ham form fill karahai aise nhi karenge hame do karan hai fixer  uska path nikal kar kar do es ke thogh <div class=" form-field" data-reactid=".0.1.0.3.1.0.0.0.2.0"><h3 class="hide" data-reactid=".0.1.0.3.1.0.0.0.2.0.0">Main Details</h3><label data-reactid=".0.1.0.3.1.0.0.0.2.0.1"><span data-reactid=".0.1.0.3.1.0.0.0.2.0.1.0">*Title </span><img class="tooltip" src="/share/res/js/avsmartlink/images/info_icon.svg" title="This is the title name of the Smartlink - This is the name that the Smartlink will be created with." data-reactid=".0.1.0.3.1.0.0.0.2.0.1.1"></label><input type="text" placeholder="Title" id="titleexternalWebsiteLink" autocomplete="off" maxlength="250" data-reactid=".0.1.0.3.1.0.0.0.2.0.2"></div> ye exting code hai    const inputs = await page.locator('input[type="text"]').all();
    if (inputs.length >= 2) {
      await inputs[0].fill(title); // Title field
      await inputs[1].fill(fileUrl); // URL field
      appendLog(`   ✍️ Form filled: Title="${title}"`);
    } else {
      throw new Error("Form inputs not found");
    }