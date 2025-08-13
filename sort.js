const numbers = [1, 4, 5, 2, 6, 7,3]
// console.log(numbers);
numbers.sort()
// console.log(numbers);

const friends = ['Sakib', 'Abdullah', 'Rakib', 'Rakin', 'Shofiq'];
console.log(friends);
friends.sort()
console.log(friends);


const ages = [2,44, 53, 23, 53, 53, 223];
ages.sort()
console.log(ages); // [2, 223, 23, 44, 53,  53, 53]

// জাভাস্ক্রিপ্ট এর সরটিং টা স্ট্রিং আকারে কাজ করে। তাই output looks like

// ascending
const sorted_ages = ages.sort(function(a, b){return a-b})
console.log(sorted_ages); // [ 2, 23,  44, 53, 53, 53, 223]

// desciending
const sorted_ases_desc = ages.sort(function(a, b){return b-a})
console.log(sorted_ases_desc); // [ 223, 53, 53, 53, 44, 23,  2 ]