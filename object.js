let person=[{
    name:"umar",
    age:21,
    
    isStudent : true,
    Place:{
        country:"India",
        city:"Wayanad"
    }
},
{
    name:"Shifan",
    age:24,
    isStudent : true,
    Place:{
        country:"India",
        city:"Malappuram"
    }
},
    
{
    name:"Sidu",
    age:23,
    isStudent : false,
    Place:{
        country:"India",
        city:"Wayanad"
    }
},
{
    name:"Ihsan",
    age:22,
    isStudent : true,
    Place:{
        country:"India",
        city:"Kozhikode"
    }
}]
console.log(person[0])
console.log(person[3])
console.log(person[1].Place.city)
console.log(person[2].isStudent)
console.log(person[0].Place.country)
console.log(person[3].age)