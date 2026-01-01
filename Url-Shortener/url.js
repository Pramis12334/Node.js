const express = require('express');
const app=express();
const path = require('path');
const Shorturl = require('./controllers/shorturl');
const url = require('./config/mongoose');


app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');



app.get('/',(req, res)=>{
    res.render("index",{Shorturl: null});
});
app.post('/shorten',(req, res)=>{

});

app.listen(3000,()=>{
    console.log("Server is listening on 3000 port");
    
});