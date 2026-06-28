const express = require('express');
const app = express();
const host = 3000;

app.get('/greet', (req, res) => {
 const name = req.query.name || 'Ospite';
 res.send(`Ciao, ${name}! Benvenuto nel nostro sito.`);
});
app.get('/',(req, res)=> {
    res.send('welcome')

});
app.get('/time',(req, res)=> {
  res.send(`Ora corrente: ${new Date().toLocaleTimeString()}`);

});
app.get('/contact',(req, res)=> {
    res.send('email');

});
app.listen(host, ()=> {
console.log(`server avviato su http://localhost:${host}/`);

});

