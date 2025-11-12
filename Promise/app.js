
//promise

// let p1 = new Promise((resolve,reject)=>{
//     console.log("promise sended the request wait for it");
    
//     setTimeout(function(){
//         let data = "i am the data coming from backend";
//         let err = "not able to get the data";
//         // resolve(data);
//         reject(err);
//     },2000)
// });

// p1.then(function(data){
//     console.log(data)
// }).catch(function(err){
//     console.log(err)
// })


// async await function

// async function getData() {
//     try{
//       let response = await  fetch('https://api.tvmaze.com/search/shows?q=girls');
//       let data = await response.json();
//       return data;
//     }catch(err){
//         console.log(err);
//         throw err;
//     }
    
// }
// console.log(getData());

//spread operator

// let arr  = [10,20,30,40];
// // let nums = [50,60,70];

// //old way
// // let ans = arr.concat(nums);
// // console.log(ans);


// //morden way
// let num = [...arr,50,60,70];
// console.log(num);

// let obj1 = {
//     name:"rahul",
//     isMale: true,
//     description: "Technical Trainer"
// }

// let obj2 = {
//     ...obj1,
//     age:26,
//     location:"delhi"
// }
// console.log(obj2);


//destructuring

//array
// let fruits = ["apple","mango","orange"];

// console.log(fruits[0]);

// let [first,second,third, fourth="banana"] = fruits;
// console.log(first);
// console.log(fourth);

//object
let obj = {
    name:"rahul",
    isMale: true,
    description: "Technical Trainer"
}

let {name,isMale,description} = obj;
console.log(name);