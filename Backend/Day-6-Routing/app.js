const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.end("Hello, Welcome to Node.js HTTP Server!");
    }else if(req.url === '/about'){
        res.end("This is the About Page");
    }else if(req.url === '/contact'){
        res.end("This is the Contact Page");
    }else if(req.url === "/user"){
        res.end(JSON.stringify({name: "John Doe", age: 30, email: "john.doe@example.com"}));
    }else{
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end("<h1>404 Not Found</h1><p>The page you are looking for does not exist.</p>");
    }
})

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});