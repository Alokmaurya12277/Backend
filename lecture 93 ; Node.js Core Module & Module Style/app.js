
const fs = require("node:fs") 
const fsP = require("fs/promises") // commanJS module
let path = require("node:path")
const os = require("node:os")

// SYNCRONOUS 
// console.log("1")
// fs.writeFileSync("hello.txt","how are you.")
// console.log("data aa gya")

// ASYNCRONOUS CALLBACK 

// fs.writeFile("hello.txt","this is asyncronus",(err)=>{
// if(err){
//     console.log("error aa gya")
// }
// console.log("data write ho gya")
// })

// PROMISE BASED ASYNCRONOUS

async function writeFile() {
    try {
        const data = await fsP.writeFile("hello.txt","this is promise based fs")
    } catch (error) {
        
    }
}
// writeFile()

async function readFile(params) {
    try {
        const data = await fsP.readFile("hello.txt","utf8")
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}
// readFile()

// console.log("2")

let student = {
    name: "Kundan",
    age: 17,
    gender:"male"
}

async function writeJson(params) {
    try {
        await fsP.writeFile("student.json",JSON.stringify(student,null,3))
    } catch (error) {
        console.log(error.message)
    }
}

// writeJson()

async function readJson(params) {
    try {
      const data =   await fsP.readFile("student.json","utf-8")
  console.log(JSON.parse(data))
    } catch (error) {
        console.log(error.message)
    }
}
// readJson()

async function append(params) {
    try {
        await fsP.appendFile("student.json",JSON.stringify(student,null,3))
    } catch (error) {
        console.log(error.message)
    }
}
// append()

async function deleteFile(path) {
    try {
        await fsP.unlink(path)
    } catch (error) {
        console.log(error.message)
    }
}
// deleteFile("student.json")

async function weiteFolder(params) {
    try {
      // await fsP.mkdir("alok")  //folder bnane ke liye
    //  await fsP.mkdir("alok/maurya",{recursive:true})  // folder ke ander folder
    await fsP.writeFile("alok/maurya/img.png","image aa gya")  // folder ke ander file and file ke ander data
    } catch (error) {
         console.log(error.message)
    }
}
// weiteFolder()

// async function readFolder(params) {
//     try {
//       let data =   await fsP.readdir("alok",{recursive:true})
//       console.log(data)
//     } catch (error) {
//         console.log(error.message)
//     }
// }

async function readFolder(params) {
    try {
      let data =   await fsP.readdir(__dirname)
      console.log(data)
    } catch (error) {
        console.log(error.message)
    }
}
// readFolder()

async function readUser(params) {
    try {
        let data = await fsP.readFile("data/users.json","utf8")
        console.log(data)
    } catch (error) {
        console.log(error.message)
    }
}
// readUser()

// console.log(path.join("data","users.json"))
// console.log(path.basename("alok/maurya"))
// console.log(path.extname("alok/maurya/img.png"))
// console.log(path.parse("alok\maurya\img.png"))

// console.log(os.arch())
// console.log(os.availableParallelism())
// console.log(os.cpus().length)
// console.log(os.version())
// console.log(os.machine())
// console.log(os.uptime())
// console.log(os.platform())
// console.log(os.totalmem())
// console.log(os.freemem())
// console.log(os.release())