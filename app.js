const express = require('express');
require('dotenv').config();
const app =  express()
const port = process.env.PORT;


//Handlebars
var hbs = require('hbs');

hbs.registerPartials(__dirname + '/views/partials', function (err) {})

//Servir contenido estatico
app.set('view engine', 'hbs');

app.use( express.static('public') );

app.get('/',(req, res) => {
    res.render('home',{
        nombre:'Fernando Herrera',
        titulo: 'Cursos de Node'
    });
});

app.get('/generic', function (req, res){
    res.render('generic',{
        nombre: 'Fernando Herrera',
        titulo:'Cursos de node'}
    );
});
app.get('/elements', function (req, res){
    res.render('elements',{
        nombre: 'Fernando Herrera',
        titulo: 'Cursos de node'});
});
app.get('*', function (req, res){
    res.sendFile(__dirname + '/public/back/404.html')
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
})