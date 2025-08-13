const numbers = [2, 4, 5, 6, 7, 7,4, 5];
const players = [{}, {}, {}]

const employee = [
    {name: 'Ashik', designation: 'content writer', salary: 25000},
    {name: "Atik", designation: 'Developer', salary: 15000},
    {name: "Rakib", designation: "Digital Markerter", salary: 25000},
    {name: "Asif", designation: "web developer", salary: 40000}

]

console.log(employee[1].salary);

for(const emp of employee){
    console.log(emp.salary);
}

for(const empo of employee){
    const empoo = empo;
    console.log(empoo.name + " " + empoo.salary);
}