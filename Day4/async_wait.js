// async function myName() {
//     return "Nabraj"
    
// }
// const result=myName()
// console.log(result)

console.log("First")
async function getUserData(params) {
    
    const data = await fetch("https://jsonplaceholder.typicode.com/posts/")
    console.log("Second")
    const response = await data.json()
    console.log(response)
    
}

getUserData()
console.log("Third")