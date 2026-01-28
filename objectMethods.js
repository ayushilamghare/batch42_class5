//object Methods

//Object.keys() returns array of keys

let user = {
    name:"rama",
    age: 23,
    city: "bangalore"
}

let keys = Object.keys(user);
console.log(keys)

let values = Object.values(user)
console.log(values)

let entries = Object.entries(user);
console.log(entries);

//object freeze makes an object completely immutable

let settings = {
    theme:"dark"
}

Object.freeze(settings)

settings.theme = "light"; //will not change
console.log(settings.theme)