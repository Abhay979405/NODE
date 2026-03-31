const fs=require("fs");
//y synchronous h
// fs.writeFileSync("./test.txt","hii abhay")

//y asynchronous h 
// fs.write("./test.txt","hii ABHAY DEVLOPER",(err)=>{});

// const result=fs.readFileSync("./test.txt","utf-8")
// console.log(result)

// fs.readFile("./test.txt","utf-8",(err,result)=>{
//     if(err){
//         console.log("Error",err);
//     }else{
//         console.log(result);
//     }
// })

//fs.appendFileSync("./test.txt",`${Date.now()} hey there`);
// fs.cpSync("./test.txt","./copy.txt");
// fs.unlinkSync("./copy.txt")

// fs.writeFileSync("./test.txt","HII ABHAY DEVLOPE");

fs.writeFile("./test.txt","hello world async",(err)=>{});
