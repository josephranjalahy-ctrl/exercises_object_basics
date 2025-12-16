// Map to names
let john = { name: "John", age: 25 };
let pete = { name: "Peter", age: 30 };
let mary = { name: "Marya", age: 28 };

let users = [ john, pete, mary ];

let names = users.map(user => user.name);

alert( names ); // John, Pete, Mary