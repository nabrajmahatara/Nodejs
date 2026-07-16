const http = require("http")

const PORT = 8000;

const server = http.createServer((req,res)=>{

    res.end("Hello ! This is our first GET Api")
})

server.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`)
})


// file number 2 setting header for html in response 
const http = require("http")

const PORT = 8000;

const server = http.createServer((req,res)=>{

    res.setHeader('Content-Type', 'text/html');

    res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Simple Page</title>
    </head>
    <body>

        <h1>Welcome to My Website</h1>
        <p>This is a simple paragraph of text on a basic HTML page.</p>
        
        <a href="https://google.com">Visit Google</a>

    </body>
    </html>`)
})

server.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`)
})