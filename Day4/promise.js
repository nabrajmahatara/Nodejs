// const response = fetch("https://api.github.com/user")
const response = fetch("https://jsonplaceholder.typicode.com/todos/")
console.log(response)

response.then((res) =>{
    return res.json()

}).then((res)=>{
    console.log(res)

}).catch((err) =>{
    console.log(err)
}
).finally(() =>{
    console.log("At the end..")
}
)
