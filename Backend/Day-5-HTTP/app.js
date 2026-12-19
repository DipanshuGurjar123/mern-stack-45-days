const http = require('http');

const server = http.createServer((req, res) => {
    res.end("Hello, Welcome to Node.js HTTP Server!");
})

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
})