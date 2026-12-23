let student=[
    {name:"student1", marks:85},
    {name:"student2", marks:45},
    {name:"student3", marks:72},
    {name:"student4", marks:30},
    {name:"student5", marks:90}
];
let result=student.map((student)=>{
    if(student.marks>=50){
        return {name:student.name, marks:student.marks, result:"pass"};
    } else {
        return {name:student.name, marks:student.marks, result:"fail"};
    }
});
console.log(result);

let result2=student.filter((student)=>{
    return student.marks>=50;
});
console.log(result2);
 
let result3=student.reduce((acc, student)=>{
    return acc + student.marks;
}, 0);
console.log(result3);   
