const http = require('http');
products=[
    {id:1, name:'mouse', price:1200},
    {id:2, name:'keyboard', price:2500},
    {id:3, name:'monitor', price:15000}
]
const server = http.createServer((req, res)=>{
    res.setHeader('Content-Type','application/json');
    if (req.url==='/api/products')
    {
        res.writeHead(200);
        res.end(JSON.stringify(products));
    }
    else
    {
        res.writeHead(400);
        res.end(JSON.stringify({message:'resource not found'}));
    }
});
server.listen(3000,'localhost',()=>
{
    console.log('Server is running on http://localhost:3000');
});