/**
 * 
 */

const books = ['physics', 'javascript', 'css', 'math']
for(let i = 0; i<books.length; i++){
    console.log(books[i]);
}

for(const book of books){
    console.log(book);
}

let i = 0;
while(i<books.length){
    console.log(books[i]);
    i++;
}

const rev_books = books.reverse();

console.log(rev_books);
console.log(books);
const sorted_books = books.sort()
console.log(books);
console.log(sorted_books);


const gadgets = [
    {name: 'laptop', price: 2600, color: 'black', brand:'lenovo'},
    {name: 'watch', price: 2344, color: 'green', brand: 'samsung'}
]

// 2D Array

