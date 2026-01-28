//javascript object 

//let user ={
// name : "rama",
// age : 25,
// isActive: true
//}


//json

let jsonData = '{"name": "Ayu", "age": 24}'

//convert json into js onject 
let user = JSON.parse(jsonData);
console.log(user)


//javascript obj ->json

let person ={
    name: "venkat",
    age: 34
}

let jsData = JSON.stringify(person)
console.log(jsData)

