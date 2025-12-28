const express = require('express');
const db = require('./db/db');
const path= require('path')
const routeCategory= require('./routes/routecategory')
const routeItems= require('./routes/routeItem')
const app = express();

// connecting the ejs file
app.set('view engine', 'ejs')

app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use(express.static(path.join(__dirname, 'public')));


app.use('/' ,routeCategory)
app.use('/items', routeItems )



const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log('server running at port '+ PORT)
})