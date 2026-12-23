
import {createRequire} from "node:module"

const require = createRequire(import.meta.url)

const Product = require("./product")
// Product()

// Product.createProduct()
import alok,{deleteChat} from "./chat.mjs"
alok.chat()

console.log(import.meta.dirname)
console.log(import.meta.filename)