let jsonData = '{"name": "Venkat", "age": 12, "city":"pune"}';

//convert json string to obj

let obj = JSON.parse(jsonData);

//iterate obj

for(let key in obj){
    console.log(key, obj[key])
}

//Json Array

let jsonArray = '["HTML","Css","JS"]';

let skills = JSON.parse(jsonArray);

for( let i=0; i<skills.length; i++){
    console.log(skills[i])
}