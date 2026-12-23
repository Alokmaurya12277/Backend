import http from "node:http";


let shoes = [
   { tile: "bata", price: 299 },
   { title: "rupane", price: 199 },
   { title: "flite", price: 176 }
]

 let phones = [
       { tile: "lava", price: 12999},
   { title: "micromax", price: 8999 },
   { title: "ai", price: 7999 }
   ]


// createServer ak new instance deta hai like server ka ak part
const server = http.createServer((req, res) => {
   //   console.log("HTTP Method",req.method)
   //   console.log("HEADERS",req.headers)
   //   console.log("URL",req.url)

   let{ url,method }= req  // request se do chijhe nikal rhe hai

   if (url === "/") {
      res.end("<h1>Welcome to ecommerce website</h1>")
   } else if (url === "/shoes" && method === "GET") {
      res.setHeader("Content-type", "application/json") // API impotant
      res.end(JSON.stringify(shoes))
   }else if (url === "/shoes" && method === "POST") {
      req.on("data",(chunks) =>{
        shoes.push(JSON.parse(chunks.toString()))
      })

      res.end("shoes added")
   }else if (url === "/phones") {
      res.setHeader("Content-type", "application/json")
      res.end(JSON.stringify(phones))
   } else {
      res.end("Not found")
   }

  
   // res.statusCode = "201"
   //res.end("hello, this is res") //  response bhej rhe hai
   //res.end("<h1> This html</h1>")  // html send kr diya and browser me h1 server se aa rha
   // res.setHeader("Content-type","text/plain")

   // res.setHeader("Content-type","application/json")
   // res.end(JSON.stringify({name:"alok",age:19}))
   console.log("name")
})


//3000 pe server run ho rha hai
server.listen(3000, () => {
   console.log("server started on port", 3000)
})
