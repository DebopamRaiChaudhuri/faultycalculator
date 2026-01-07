alert("faulty calculator");
//I did it
let a = prompt("First number")
let b = prompt("Second number")
let o = prompt( "Select Operator (+ , - , * , /)")
let random = Math.random() 

// if (random < 0.1) {
//     if (o==="+"){
//         alert("Result:"+ a-b)
//     }
//     else if(o === "-"){
//         alert("Result:"+ a/b)
//     }
//     else if(o === "*"){
//         alert("Result:"+ a+b)
//     }
//     else if(o === "/"){
//         alert("Result:"+ a**b)
//     }
    
// }
// else{
//  if (o==="+"){
//         alert("Result:"+ a+b)
//     }
//     else if(o === "-"){
//         alert("Result:"+ a-b)
//     }
//     else if(o === "*"){
//         alert("Result:"+ a*b)
//     }
//     else if(o === "/"){
//         alert("Result:"+ a/b)
//     }
// }

// Evalsolution (Code with harry)


let obj = {
     "+" : "-",
     "*" : "+",
     "-" : "/",
     "/" : "**",
}
     if (random > 0.1) {
        alert (`Result ${eval(`${a} ${o} ${b}`)}`)
    }
   else{
    o = obj[o] 
    alert (`Result ${eval(`${a} ${o} ${b}`)}`)
} 