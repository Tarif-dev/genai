const express = require('express')
const authRoutes = require('./routes/auth.routes')


const app = express()
app.use(express.json())

app.use('/api/auth',authRoutes)

app.get('/',(req,res)=>{
  res.send('Welcome to Interview Master API')
})

module.exports = app