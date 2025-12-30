const http = require('http');

const server = http.createServer((req,res)=>{
    console.log(req, 'req');
    res.writeHead(200,{"content-type" : "text/plain"});
    res.end('Hlo https from suraj http module')
});

const port = 3000;

server.listen(port,()=>{
    console.log(`Server is now listning to port${port}`);
})