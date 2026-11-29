//using getter and setter...........
class CreateUser{
    constructor(firstName, lastName, age) {
  this.firstName = firstName
  this.lastName = lastName
  this.age = age
}

get FullName(){
    console.log("gettingg..........");
    return `${this.firstName}+ " " + ${this.lastName}`
}
 set fullName(value){
        const [firstName,lastName] = value.split(" ")
        this.firstName = firstName
        this.lastName = lastName
    }
    
getBirthyear() {
    return new Date().getFullYear() - this.age;
}
}


const user1 = new CreateUser("Badahan", "Chakraborthy", 41)
const user2 = new CreateUser("Dip", "CHowdhury", 21)












//Getter and setter...........
// const user ={
//     firstName: "Dip",
//     lastName: "Chowdhury",
//     get fullName(){
//         console.log("getting.........");
//         return `${this.firstName} ${this.lastName}`
//     },
    
//     set fullName(value){
//         const [firstName,lastName] = value.split(" ")
//         this.firstName = firstName
//         this.lastName = lastName
//     }
    

// }

// // console.log(user.fullName);

// user.fullName = "Digonto Chy"
// console.log(user.fullName());
// user.fullName = "DIp CHowdhury"