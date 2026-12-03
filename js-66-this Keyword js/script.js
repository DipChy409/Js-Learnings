//1st usages of this keyword
// function hii(){
//     this.hello = "WORld"
//     console.log(this);
// }
// new hii()

//2nd usages of this keyword
// const user ={
//     firstName: "DIP",
//     lastName: "CHY",
//     tags: ["a","b","c"],
//     // fullName(){
//     //     function getAge(){
//     //         console.log("Getting Age");
//     //         console.log(this);
//     //     }
//     //     getAge()
//     //    console.log(this);
//     // }
//     printTags(){
//         console.log(this.tags);
//         this.tags.forEach(function(para){
//             console.log(this);
//         }, this)
//     }
// }
// console.log(user.printTags());

//3rd usages of this keyword
// const body = document.querySelector('body')
// body.addEventListener("click", (e)=>{
//     console.log(e.target);
//     console.log(e.currentTarget);
//     console.log(this);
// })




// const user ={
//     firstName: "DIP",
//     lastName: "CHY",
//     tags: ["a","b","c"],
//     printTags: function(){ //Dont use arrow function as a method if you need to access the object-key cause arrow method this will always represent the window(outer) object
//         console.log(this);
//     }
// }

// class User{
//     constructor(){
//         this.firstName = "DIP"
//         console.log(this);
//     }
//     getUser(){
//         console.log(this);
//     }
// }

// new User();

