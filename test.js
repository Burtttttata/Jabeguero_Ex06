import needle from 'needle';

const students = [
    { stdnum: '8051495845', fname: 'Mary Jane', lname: 'Watson', age: 21 },
    { stdnum: '8051495846', fname: 'Peter', lname: 'Parker', age: 21 },
    { stdnum: '8051495847', fname: 'Gwen', lname: 'Stacy', age: 20 },
    { stdnum: '8051495848', fname: 'Miles', lname: 'Morales', age: 19 },
    { stdnum: '8051495849', fname: 'Ned', lname: 'Leeds', age: 21 }
];
// students

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
// sleep func for delay

console.log("Saving le students");
for (let i = 0; i < students.length; i++) {
    needle.post('http://localhost:3000/save-student', students[i], (err, res) => {
        console.log(res.body);
    });
    await sleep(200);
}
// adding every student

await sleep(500);
console.log("\nGET /members");
needle.get('http://localhost:3000/members', (err, res) => {
    console.log(res.body);
});
// getting every student

await sleep(500);
console.log("\nGET /user");
needle.get('http://localhost:3000/user?stdnum=8051495845', (err, res) => {
    console.log(res.body);
});
// getting specific student

await sleep(500);
console.log("\nPOST /update");
needle.post('http://localhost:3000/update', { fname: 'Mary Jane' }, (err, res) => {});
// updating specific student

await sleep(500);
console.log("\nPOST /remove-user");
needle.post('http://localhost:3000/remove-user', { stdnum: '8051495849' }, (err, res) => {});
// deleting specific student

await sleep(500);
console.log("\nPOST /remove-all-user");
needle.post('http://localhost:3000/remove-all-user', {}, (err, res) => {
    console.log(res.body);
});
// deleting every student