//problem statement

// let userDetails = {
//     name: "rahul prajapati",
//     age: 25,
//     isMale: true,
//     jobDescription: "Technical Trainer",

   
// }
// //first class function
// let printDetials= function(state,region){
//         return (`my name is ${this.name}, I am from ${state},${region}`);
//     }

// console.log(userDetails.printDetials());
//when we use call
// console.log(printDetials.call(userDetails));

// apply()
// console.log(printDetials.apply(userDetails,["tamil Nadu","india"]))

// let userDetails2 = {
//     name: "ram",
//     age: 28,
//     isMale: true,
//     jobDescription: "software Trainer",

// }

//call
// console.log(userDetails2.printDetials());
// console.log(printDetials.call(userDetails2,"delhi","region"));

//bind()

// let newFunc = printDetials.bind(userDetails2,"delhi","region");
// console.log(newFunc());


//object.create()

let vehicleTemplate = {
    start:function(){
        console.log("Start a car");
    },
    stop:function(){
        console.log("stop a car");
    }
}

let car = Object.create(vehicleTemplate);
car.start();
car.stop();