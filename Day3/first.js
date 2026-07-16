//Const and Let are Blocked scoped variables. They are not hoisted to the top of the block.
const userDetails ={
    name: "John",
    age: 30,
    city: "New York"
}
 userDetails.name = "Jane"; // This is allowed because we are modifying the property of the object, not reassigning
 //   the variable itself.
console.log(userDetails.name); // Output: Jane