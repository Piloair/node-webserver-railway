const express = require('express');
const app =  express()
const port = 8081;

//Servir contenido estatico
app.use( express.static('public/templated-roadtrip'));






app.get('/', function (req, res){
    res.send('Inicio')
});
app.get('/generic', function (req, res){
    res.sendFile(__dirname + '/public/templated-roadtrip/generic.html')
});
app.get('/elements', function (req, res){
    res.sendFile(__dirname + '/public/templated-roadtrip/elements.html')
});
app.get('*', function (req, res){
    res.sendFile(__dirname + '/public/404.html')
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
})