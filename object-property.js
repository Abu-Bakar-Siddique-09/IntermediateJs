const students=[
    {id:21,name:'Smith'},
    {id:22,name:'John'},
    {id:23,name:'Doe'},
    {id:24,name:'Jane'},
]

console.log(students[0].name); //Smith
console.log(students.map(s=>s.id));

console.log(students.filter(s=>s.id>22));
console.log(students.find(s=>s.id>22));
