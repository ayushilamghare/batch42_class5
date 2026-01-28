//object is the collection of realted data and functionality
//stored as key-value pair

let student={
    "name": "ayu",
    age: 12
}

console.log(student.name);

for(let key in student){
    console.log(student[key])
}

//object with functions

let mobile = {
    brand: "iphone",
    market: function(){
        console.log("now in market")
    }
}

mobile.market();

let producr={
    id: 1,
    name: "laptop",
    price: 50000,
    discount: 5000,
    finalPrice: function(){
        return this.price - this.discount;
    }
}
console.log(producr.finalPrice())