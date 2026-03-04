// console.log("Hello, World!");

// const person = {
//     name: "Alice",
//     age: 30,
//     address: {
//         street: "123 Main St",
//         city: "Anytown",
//         country: "USA"
//     }
// };

// console.log(person)
//  // Json -> JavaScript Object Notation
//  // JSON.stringify() -> JavaScript Object to JSON String
// const jsonString = JSON.stringify(person);
// console.log(jsonString);

// console.log(typeof jsonString); // string


// // JSON.parse() -> JSON String to JavaScript Object
// const parsedObject = JSON.parse(jsonString);
// console.log(parsedObject);
// console.log(typeof parsedObject); // object 

// const jsonString2 = '{"name":"Bob","age":25,"address":{"street":"456 Elm St","city":"Othertown","country":"USA"}}';
// const parsedObject2 = JSON.parse(jsonString2);
// console.log(parsedObject2);


// json Placeholder -> https://jsonplaceholder.typicode.com/

// fetch('https://jsonplaceholder.typicode.com/posts/1')
//  .then(resp => resp.json())
//  .then(json => console.log(json))



const fetchDataBtn = document.getElementById('fetchDataBtn');

fetchDataBtn.addEventListener('click', () => {  
    fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(resp => resp.json())
        .then(json => console.log(json))
        .catch(error => console.error('Error fetching data:', error));
});


const fetchData = () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(res => res.json())
    .then(data => console.log(data))
}