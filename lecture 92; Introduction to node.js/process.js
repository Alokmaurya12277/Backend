// // console.log(process);

// console.log(process.version);  // node ka version 
// console.log(process.pid); //process id hai
// console.log(process.platform)  // window = win32,macOs = darwin

// console.log(process.uptime()) // process ko start huye kitna time ho gya 
// console.log(process.arch);


// console.log(process.argv);

// let name = process.argv[2]
//  console.log(`Hii , ${name}`);

let num1 = Number(process.argv[2])
let num2 = Number(process.argv[3])
let operator = process.argv[4]

// console.log(num1+num2);

if(operator === "+"){
    console.log(num1+num2);
    
}else if(operator === "*"){
    console.log(num1*num2);
    
}