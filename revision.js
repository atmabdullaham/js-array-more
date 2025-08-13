/**
 * 1. const value not goin to change
 * 2. let > value might change
 * 3. var > should not use  
 */


// Premetive type
const price = 500; // number
console.log(price);
const name = "Jahirul Islam"; // string
const isPoor = false; // boolean


// Non premetive type
const friends = ['Elon', 'Mark', 'Billal', 'Sakib'];
const student = {class:6, sName : "Jaber"}

//condition
if(price > 299){
    console.log("too expensive. not affordable");
}else{
    console.log("Oh effordable");
}

// loop
let pushUp = 0;
while (pushUp < 10){
    console.log("push up");
    pushUp++;
}


for (let i = 0; i<20; i++){
    console.log(i);
}