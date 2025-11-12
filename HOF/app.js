//case1

function A(B){
    console.log("i am inside A ");
    B();
}


function B(){
    console.log("I am inside B");
}

// A(B)
A(function B(){
    console.log("I am inside B");
})

// CASE2

// function A(){
//     console.log("i am inside A ");
    
//     function B(){
//         return("i am inside b");
//     }
//    return B;
// }
// let newFun =A();
// console.log(newFun());


//apply
// Problem statement 
let userDetails={
    name:"rahul",
    age:25,
    Designation: "Technical Trainer",
    
}
//generic function
let printDetails= function(state,region){
        console.log(`my name is ${this.name} and i am from ${state} ${region}`);
}

let newFun = printDetails.bind(userDetails,"delhi","region")
newFun();
printDetails.apply(userDetails,["delhi","region"])

let userDetails2={
    name:"ram",
    age:27,
    Designation: "Technical Trainer",
   
}

printDetails.apply(userDetails2,["delhi","region"])