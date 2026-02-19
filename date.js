const time=new Date();

console.log(time.getFullYear());
console.log(time.getMonth());
console.log(time.getDate());
console.log(time.getDay());
console.log(time);

//const time = new Date();
// console.log(time);

console.log("first");

setTimeout(function(){
    console.log("second");
},4000);

setInterval(() => {
    console.log("amare treat dey")
}, 2000);
console.log("third");
console.log("fourth");
console.log("fifth");