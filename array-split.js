const nums=[1,2,3,4,5,6,7,8,9];
const part=nums.slice(2,5);
console.log(part);
console.log(nums);

const removed=nums.splice(2,5,77,88,99);
console.log(removed);
console.log(nums);

//join
const together=nums.join('limon');
console.log(together);

