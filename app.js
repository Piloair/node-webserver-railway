const express = require('express');
const app =  express()
const port = 8081;

//Servir contenido estatico
app.use( express.static('public'));






app.get('/', function (req, res){
    res.send('Inicio')
});
app.get('/Hello-World', function (req, res){
    res.send('Hello World')
});
app.get('*', function (req, res){
    res.sendFile(__dirname + '/public/404.html')
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
})