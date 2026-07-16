const http = require('http')
const PORT = 3000

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html')
    
    
    res.end(`<!DOCTYPE html><html lang="en"> 
 <head>
     <meta charset="UTF-8">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>Random HTML Page Template</title>
     <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f9;
            color: #333;
            margin: 0;
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
         }
        .card {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            text-align: center;
            max-width: 400px;
            width: 100%;
         }
        button {
            background-color: #007BFF;
            color: white;
            border: none;
            padding: 10px 20px;
            font-size: 16px;
            border-radius: 5px;
            cursor: pointer;
            transition: background 0.3s;
         }
         button:hover {
            background-color: #0056b3;
         }
         #result {
            font-size: 24px;
            font-weight: bold;
            margin-top: 20px;
            color: #28a745;
         }
    </style>
 </head>
 <body>

    <div class="card">
        <h1>Welcome to My Page</h1>
        <p>This is a standard container featuring a responsive design layout and an interactive element built with JavaScript.</p>
        
        <!-- Interactive Widget Component -->
        <button onclick="generateRandomNumber()">Generate Number</button>
        <div id="result">--</div>
    </div>

    <script>
        function generateRandomNumber() {
            // Generates a random integer between 1 and 100
            const num = Math.floor(Math.random() * 100) + 1;
            document.getElementById('result').textContent = num;
        }
    </script>

 </body>
 </html>`)
})

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})