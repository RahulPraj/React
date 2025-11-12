// console.log("hello");

//data type
// let name = "rahul";
// let lastName = "Prajapati";
// console.log(name+ " " + lastName);
// console.log(`my name is ${name} and my last name is ${lastName}`)
// console.log("name");

//Number
// let a = 10;
// let b = 10.45;
// let c= -4;

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(a+b);
// console.log(Math.min(4,5,10,2,12));
// console.log(Math.ceil(b));
// console.log(Math.floor(b));

// // let randomNumber = Math.random()*10
// let randomNumber =Math.floor( Math.random()*10);
// console.log(randomNumber);
// let lucky = 7;
// if(lucky === randomNumber){
//     console.log("Thala for a reason");
// }else{
//     console.log("Try your luck next time");
// }


// functions
// function sum(num1,num2){

//     let a = num1;
//     let b = num2;
//     // console.log(a+b);
//     return(a+b);
// }
// let ans  = sum(10,20);
// console.log(ans);

// way-2
// let sum = (num1,num2)=>{
//     let a = num1;
//     let b = num2;
//     // console.log(a+b);
//     return(a+b);
// }
// console.log(sum());

// array

// let a = [10,20,30,40,["helo",false,null],50,"rahul",true,undefined];
// console.log(a);
// console.log(a[4][1]);

//object
// let obj = {
//     name:"rahul",
//     address :"Delhi",
//     age:25,
//     genderMale:true,
//     fn: function (){
//         return (`my name is ${this.name}`)
//     },
//     newObj:{
//         teaching:"Frontend Framework",
//         exprence: 4,
//         college: "SKCET"
//     }
// }

// console.log(obj);
// console.log(obj.address);
// // console.log(obj.fn());
// console.log(obj.newObj.college);

// let 
// let a =10 ;
// // let a = 20;
//  a = "rahul";
// console.log(a);

//var
// var a=10;
// var a =20;
// a= true
// console.log(a);

//const
// const a=10;
// // const a =20;
// a = "rahul"
// console.log(a);

//hoisting

// console.log(a);
// var a = 10;
// console.log(a);

//let
// console.log(a);
// let a = 10;
// console.log(a);

// how js work

// var  a = 100;
// function b(){
//     console.log("inside b")
// }

// console.log(a)
// b();


// constructor function

// function Person(userName,age){
//     this.name =userName;
//     // this.age = age;
// }

// const User = new Person("rahul",25);
// console.log(User);

//class in js
class Person{

    constructor(userName,age){
       this.name =userName;
        this.age = age;  
    }
}
const user = new Person("rahul", 25);
console.log(user);
