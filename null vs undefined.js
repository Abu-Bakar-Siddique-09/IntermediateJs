let pakhi;
console.log(pakhi); //undefined

function add(num1,num2){
    console.log(num1+num2);
    return; //undefined
}
const result=add(2,3);
console.log(result); //undefined

function add(n1,n2){
    console.log(n1,n2); //5,undefined
}
add(5);

const premik={name:'smart dude',phone:456789};
console.log(premik.gf); //undefined

let fun=undefined;
console.log(fun); //undefined

let ages=[2,5,9];
console.log(ages[11]); //undefined

//null
let romantic;
console.log(romantic); //undefined

romantic='true love';
console.log(romantic); //true love

romantic=null;
console.log(romantic); //null

