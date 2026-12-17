require('dotenv').config();
require('./database/database');

const express = require('express')
const PORT = process.env.PORT
const CORS = require('cors')
const morgan = require('morgan')

const app = express()

app.use(CORS)
app.use(morgan)
app.use(express.json())

app.listen(PORT, ()=>{
    console.log(`Server is running at PORT: ${PORT}`);
})