const server = require('http').createServer();

server.on('request', (req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>

<h1 >Hello, World!</h1>

</body>
</html>`);



    console.log('Request received:', req.method, req.url);

    console.clear();

    console.log('Server is running on http://localhost:8000\n', 'status:',res.statusCode,',', res.statusMessage);


});
server.listen(8000);
