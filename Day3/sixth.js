// Spread Operator
export const place =['New York', 'London', 'Tokyo']
//default export
export default place
//names export
export const cartoons = ['Tom and Jerry', 'SpongeBob', 'Looney Tunes']
console.log(...place)

//Rest Operator
function myTodolist(...items){
    console.log(items);
}
myTodolist('eat', 'sleep', 'code', 'repeat');
