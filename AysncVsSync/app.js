
//sync

// console.log("first line");
// console.log("second line");
// console.log("third line");


//async
// console.log("start");

// setTimeout(function(){
//     console.log("run after 4 sec");
// },4000)

// setTimeout(function(){
//     console.log("run after 2 sec");
// },2000)

// setTimeout(function(){
//     console.log("run after 0sec");
// },)
// console.log("end")

//setInterval()

let timer = 0;

let killSwitch = setInterval(()=>{
    timer++;
    console.log("timer:",timer);

    if(timer === 10){
        clearInterval(killSwitch);
    }
},1000)
