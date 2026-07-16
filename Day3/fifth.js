// Object and Array Destructuring

//Array
const person = ['John', 'Doe',  'Engineer'];

const [first, ...nextItems]= person;
console.log(first); 
console.log(nextItems); 

//object
const persondetails = {
    name: 'Doe',
    age: 30,
    profession: 'Engineer'
};

const {name, profession,...others} = persondetails;
console.log(name);
console.log(profession);
console.log(others);
