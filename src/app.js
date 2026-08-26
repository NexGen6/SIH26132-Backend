const express = require('express') ;


const app = express() ;

app.get('/' , (req, res) => {
     res.send('server is ready')
})

app.get('/about' , (req, res) => {
     res.send('this is the about page')
})


module.exports = app ;