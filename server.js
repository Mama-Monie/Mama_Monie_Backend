require('dotenv').config()
require('./database/database')

const express = require('express')
const PORT = process.env.PORT

const app = express()

app.use(express.json())

app.listen(PORT, ()=>{
    console.log(`Server is running at PORT: ${PORT}`);
})