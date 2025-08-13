// let price = 25;
// const comp_price = price;

// price = 15

// console.log(price);
// console.log(comp_price);

const products = [25, 26, 27];
// const comp_products = products;


// system 1 (fokira)

const comp_porducts = [];
for(const pd of products){
    comp_porducts.push(pd)
}


comp_porducts[0] = 70;
// console.log(products);
// console.log(comp_porducts);



// system: 2
const numbers = [1, 3, 5, 6, 7,6]

const new_numbers = Array.from(numbers);
numbers[1] = 12
new_numbers[1] = 15

console.log(numbers);
console.log(new_numbers);

// system 3
const new_numbers2 = [].concat(numbers);
console.log(new_numbers2);

numbers[1] = 3

// system 4
const new_numbers3 = [...numbers];
console.log(new_numbers3);

// shallow copy vs deep copy