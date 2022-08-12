const http = require('http');
const persona = {
    nombre:'luis',
    Edad:30
};

http.createServer( (req,res) => {
    console.log(req);
    //res.writeHead(200,{'Content-Type':'application/json'});
    // res.setHeader('Content-Disposition', 'attachment, filename=lista.csv');
    // res.writeHead(200,{'Content-Type':'application/csv'});
    //res.write(JSON.stringify(persona));
    // res.write('id, nombre\n');
    // res.write('1, Fernando\n');
    // res.write('2, Maria\n');
    // res.write('3, Juan\n');
    // res.write('4, Pedro\n');
    res.write('Hola Mundo');
    res.end();

    
})
.listen( 8081 );

console.log('Escuchando el puerto ',8081);