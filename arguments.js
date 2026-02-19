function sum(a,b){
    console.log(...arguments);
    return a+b+arguments[2];
}
console.log(sum(2,3,4,5));