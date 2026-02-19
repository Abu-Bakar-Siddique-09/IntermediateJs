const number=[1,2,3,4,5];
const output=[];

for(let i=0;i<number.length;i++){
    const element=number[i];
    const result=element*element;
    output.push(result);
}
console.log(output);

//map
const result=number.map(function(element,i,a){
   console.log(element,i,a);

})
const result2=number.map(function(e){
    return e*e;
})
console.log(result2);

const res=number.map(x=>x*x);
console.log(res);

const bigger=number.filter(x=>x>4);
console.log(bigger);

const smaller=number.filter(x=>x<4);
console.log(smaller);

const isThere=number.find(x=>x>4);
console.log(isThere);

const isThere2=number.filter(x=>x>6);
console.log(isThere2);