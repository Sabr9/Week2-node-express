require("dotenv").config();

const express = require('express');
const app = express();

//JSON parsing
app.use(express.json());

//Get
app.get('/',(req, res) =>{
    res.send('My week 2 API!');
});

//Post /user
app.post('/user', (req, res) =>{
    const {name, email} = req.body;

    if(!name || !email){
        return res.status(400).send('Missing name or Email');
    }

    res.send(`Hello, ${name}!`);
});

//Get /user/:id
app.get('/user/:id',(req, res) => {
    res.send(`User ${req.params.id} profile`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log (`Server running on http://localhost:${PORT}`)
});